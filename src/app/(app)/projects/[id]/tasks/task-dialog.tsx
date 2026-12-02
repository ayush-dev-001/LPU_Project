"use client";

import { useActionState, useState, useEffect, useRef } from "react";
import { Check, LoaderCircle, X, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SubmitButton } from "@/components/ui/submit-button";
import { Input, Textarea, Select, Field, FormMessage } from "@/components/ui/form";
import { toDateInputValue } from "@/lib/utils";
import { createTask, updateTask, deleteTask } from "./actions";
import type { ActionState } from "@/lib/action-state";
import type { TaskPriority, TaskStatus } from "@/generated/prisma/enums";

export type TaskItem = {
  id: string;
  projectId: string;
  title: string;
  description: string | null;
  status: TaskStatus;
  priority: TaskPriority;
  assigneeId: string | null;
  milestoneId: string | null;
  startDate: Date | string | null;
  dueDate: Date | string | null;
  position: number;
  assignee?: { id: string; name: string; email: string } | null;
  milestone?: { id: string; title: string } | null;
};

type OptionUser = {
  id: string;
  name: string;
  email: string;
};

type OptionMilestone = {
  id: string;
  title: string;
};

type TaskDialogProps = {
  projectId: string;
  isOpen: boolean;
  onClose: () => void;
  task?: TaskItem | null;
  defaultStatus?: TaskStatus;
  canManage: boolean;
  isAssignee: boolean;
  assigneeOptions: OptionUser[];
  milestoneOptions: OptionMilestone[];
};

export function TaskDialog({
  projectId,
  isOpen,
  onClose,
  task,
  defaultStatus = "TODO",
  canManage,
  isAssignee,
  assigneeOptions,
  milestoneOptions,
}: TaskDialogProps) {
  const isEditing = Boolean(task?.id);
  const isMemberOnly = isEditing && !canManage && isAssignee;

  const [state, formAction] = useActionState(isEditing ? updateTask : createTask, undefined);
  const [deleteState, deleteAction] = useActionState(deleteTask, undefined);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);

  useEffect(() => {
    closeRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;

    const dialog = dialogRef.current;
    const panel = panelRef.current;
    if (!dialog || !panel) return;

    const previousFocus = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
    const focusableSelector =
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
    const getFocusable = () =>
      Array.from(panel.querySelectorAll<HTMLElement>(focusableSelector));
    getFocusable()[0]?.focus();

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      dialog.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: 180,
        easing: "ease-out",
      });
      panel.animate(
        [
          { opacity: 0, transform: "translateY(8px) scale(0.98)" },
          { opacity: 1, transform: "translateY(0) scale(1)" },
        ],
        { duration: 220, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" },
      );
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeRef.current();
        return;
      }

      if (event.key !== "Tab") return;
      const focusable = getFocusable();
      if (focusable.length === 0) return;
      const first = focusable[0]!;
      const last = focusable[focusable.length - 1]!;
      if (event.shiftKey && (document.activeElement === first || !panel.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !panel.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    };

    dialog.addEventListener("keydown", handleKeyDown);
    return () => {
      dialog.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus();
    };
  }, [isOpen]);

  useEffect(() => {
    if (state?.success) {
      onClose();
    }
  }, [state?.success, onClose]);

  useEffect(() => {
    if (deleteState?.success) {
      onClose();
    }
  }, [deleteState?.success, onClose]);

  if (!isOpen) return null;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="task-dialog-title"
      tabIndex={-1}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
    >
      <div
        ref={panelRef}
        className="relative w-full max-w-lg rounded-xl border border-slate-200 bg-white p-6 shadow-xl max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <h2 id="task-dialog-title" className="text-base font-semibold text-slate-900">
            {isEditing ? (isMemberOnly ? "Update your task" : "Edit task") : "New task"}
          </h2>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 p-1.5 h-auto"
          >
            <X className="size-4" aria-hidden />
            <span className="sr-only">Close</span>
          </Button>
        </div>

        <form action={formAction} className="mt-4 space-y-4" noValidate>
          <input type="hidden" name="projectId" value={projectId} />
          {task?.id && <input type="hidden" name="taskId" value={task.id} />}

          <FormMessage
            error={state?.fieldErrors ? undefined : state?.error}
            success={state?.success}
          />

          {isMemberOnly && (
            <p className="rounded-md bg-slate-50 p-2 text-xs text-slate-600">
              As a team member, you can update the <strong>status</strong> and <strong>description</strong> of your assigned task.
            </p>
          )}

          <Field
            label="Title"
            htmlFor="task-title"
            errors={state?.fieldErrors?.title}
          >
            <Input
              id="task-title"
              name="title"
              defaultValue={task?.title ?? ""}
              required
              disabled={isMemberOnly}
              placeholder="e.g. Design homepage wireframe"
            />
          </Field>

          <Field
            label="Description"
            htmlFor="task-description"
            errors={state?.fieldErrors?.description}
            hint="Max 5000 characters."
          >
            <Textarea
              id="task-description"
              name="description"
              defaultValue={task?.description ?? ""}
              rows={3}
              placeholder="Optional task details or notes…"
            />
          </Field>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Status" htmlFor="task-status" errors={state?.fieldErrors?.status}>
              <Select
                id="task-status"
                name="status"
                defaultValue={task?.status ?? defaultStatus}
              >
                <option value="TODO">To do</option>
                <option value="IN_PROGRESS">In progress</option>
                <option value="IN_REVIEW">In review</option>
                <option value="DONE">Done</option>
              </Select>
            </Field>

            <Field label="Priority" htmlFor="task-priority" errors={state?.fieldErrors?.priority}>
              <Select
                id="task-priority"
                name="priority"
                defaultValue={task?.priority ?? "MEDIUM"}
                disabled={isMemberOnly}
              >
                <option value="LOW">Low</option>
                <option value="MEDIUM">Medium</option>
                <option value="HIGH">High</option>
                <option value="URGENT">Urgent</option>
              </Select>
            </Field>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Assignee" htmlFor="task-assigneeId" errors={state?.fieldErrors?.assigneeId}>
              <Select
                id="task-assigneeId"
                name="assigneeId"
                defaultValue={task?.assigneeId ?? ""}
                disabled={isMemberOnly}
              >
                <option value="">Unassigned</option>
                {assigneeOptions.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name}
                  </option>
                ))}
              </Select>
            </Field>

            <Field label="Milestone" htmlFor="task-milestoneId" errors={state?.fieldErrors?.milestoneId}>
              <Select
                id="task-milestoneId"
                name="milestoneId"
                defaultValue={task?.milestoneId ?? ""}
                disabled={isMemberOnly}
              >
                <option value="">None</option>
                {milestoneOptions.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.title}
                  </option>
                ))}
              </Select>
            </Field>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Start date" htmlFor="task-startDate" errors={state?.fieldErrors?.startDate}>
              <Input
                id="task-startDate"
                name="startDate"
                type="date"
                defaultValue={toDateInputValue(task?.startDate)}
                disabled={isMemberOnly}
              />
            </Field>

            <Field label="Due date" htmlFor="task-dueDate" errors={state?.fieldErrors?.dueDate}>
              <Input
                id="task-dueDate"
                name="dueDate"
                type="date"
                defaultValue={toDateInputValue(task?.dueDate)}
                disabled={isMemberOnly}
              />
            </Field>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            {canManage && isEditing && task ? (
              confirmDelete ? (
                <div className="flex items-center gap-2">
                  <span className="text-xs text-red-600 font-medium">Delete task?</span>
                  <SubmitButton
                    formAction={deleteAction}
                    variant="danger"
                    size="sm"
                    pendingText="Deleting…"
                  >
                    Yes
                  </SubmitButton>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setConfirmDelete(false)}
                  >
                    Cancel
                  </Button>
                </div>
              ) : (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setConfirmDelete(true)}
                  className="text-slate-400 hover:text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="size-4 mr-1.5" /> Delete
                </Button>
              )
            ) : (
              <div />
            )}

            <div className="flex items-center gap-2">
              <Button type="button" variant="outline" size="sm" onClick={onClose}>
                Cancel
              </Button>
              <SubmitButton size="sm" pendingText="Saving…">
                {isEditing ? "Save changes" : "Create task"}
              </SubmitButton>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export function TaskCompletionButton({
  isCompleted,
  onComplete,
  action,
  taskId,
  onError,
}: {
  isCompleted: boolean;
  onComplete?: () => Promise<
    { error?: string; success?: string | boolean } | undefined
  >;
  action?: (
    previousState: ActionState,
    formData: FormData,
  ) => Promise<ActionState>;
  taskId?: string;
  onError?: (message: string) => void;
}) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [isPending, setIsPending] = useState(false);
  const [completedLocally, setCompletedLocally] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const completed = isCompleted || completedLocally;

  const celebrate = (origin: DOMRect | null) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!origin) return;

    const colors = ["#8b7cf6", "#7ef5b8", "#f26b3a", "#fbbf24"];
    for (let index = 0; index < 18; index++) {
      const particle = document.createElement("span");
      particle.setAttribute("aria-hidden", "true");
      particle.className = "pointer-events-none fixed z-[100] size-2 rounded-full";
      particle.style.left = `${origin.left + origin.width / 2}px`;
      particle.style.top = `${origin.top + origin.height / 2}px`;
      particle.style.backgroundColor = colors[index % colors.length]!;
      document.body.appendChild(particle);

      const angle = (index / 18) * Math.PI * 2;
      const distance = 28 + Math.random() * 32;
      const animation = particle.animate(
        [
          { opacity: 1, transform: "translate(-50%, -50%) scale(0.7)" },
          {
            opacity: 0,
            transform: `translate(calc(-50% + ${Math.cos(angle) * distance}px), calc(-50% + ${Math.sin(angle) * distance}px)) rotate(${180 + Math.random() * 180}deg) scale(1)`,
          },
        ],
        { duration: 650, easing: "cubic-bezier(0.15, 0.7, 0.35, 1)" },
      );
      animation.onfinish = () => particle.remove();
    }
  };

  const handleComplete = async () => {
    if (completed || isPending) return;
    const celebrationOrigin = buttonRef.current?.getBoundingClientRect() ?? null;
    setIsPending(true);
    setError(null);
    try {
      let result: { error?: string; success?: string | boolean } | undefined;
      if (onComplete) {
        result = await onComplete();
      } else if (action && taskId) {
        const formData = new FormData();
        formData.set("taskId", taskId);
        formData.set("status", "DONE");
        result = await action(undefined, formData);
      } else {
        throw new Error("A completion action is required.");
      }
      if (!result) throw new Error("The completion action returned no result.");
      if (result.error) {
        if (onError) onError(result.error);
        else setError(result.error);
        return;
      }
      if (result.success) {
        setCompletedLocally(true);
        celebrate(celebrationOrigin);
      }
    } catch {
      const message = "Unable to complete this task. Please try again.";
      if (onError) onError(message);
      else setError(message);
    } finally {
      setIsPending(false);
    }
  };

  return (
    <span className="inline-flex items-center gap-1">
      <button
        ref={buttonRef}
        type="button"
        disabled={completed || isPending}
        aria-busy={isPending}
        aria-label={isPending ? "Completing task" : completed ? "Task completed" : "Mark task complete"}
        title={completed ? "Task completed" : "Mark task complete"}
        onClick={(event) => {
          event.stopPropagation();
          void handleComplete();
        }}
        className={`inline-flex size-7 shrink-0 items-center justify-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:cursor-default ${
          completed
            ? "border-emerald-500 bg-emerald-50 text-emerald-700"
            : "border-slate-200 text-slate-400 hover:border-emerald-500 hover:bg-emerald-50 hover:text-emerald-700"
        }`}
      >
        {isPending ? (
          <LoaderCircle className="size-4 motion-safe:animate-spin" aria-hidden />
        ) : completed ? (
          <Check className="size-4" aria-hidden />
        ) : (
          <span className="size-3 rounded-full border border-current" aria-hidden />
        )}
      </button>
      {error && (
        <span role="alert" className="max-w-40 text-[11px] text-red-600">
          {error}
        </span>
      )}
    </span>
  );
}

export function StatusSelect({
  taskId,
  currentStatus,
  action,
}: {
  taskId: string;
  currentStatus: TaskStatus;
  action: (prev: ActionState, formData: FormData) => Promise<ActionState>;
}) {
  const [, formAction] = useActionState(action, undefined);

  return (
    <form action={formAction} className="flex items-center gap-1.5">
      <input type="hidden" name="taskId" value={taskId} />
      <Select
        name="status"
        defaultValue={currentStatus}
        onChange={(e) => e.currentTarget.form?.requestSubmit()}
        className="h-8 text-xs min-w-[125px]"
      >
        <option value="TODO">To do</option>
        <option value="IN_PROGRESS">In progress</option>
        <option value="IN_REVIEW">In review</option>
        <option value="DONE">Done</option>
      </Select>
    </form>
  );
}


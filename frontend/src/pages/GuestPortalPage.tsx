import React, { useCallback, useEffect, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Icon } from '../components/common/Icon';
import { LayoutOutletContext } from '../components/layout/AppShell';
import { useAuth } from '../context/AuthContext';
import {
  api,
  ApiError,
  BookingRecord,
  DiningReservationRecord,
  StayTask,
  TaskCategory,
  TaskPriority,
  TaskStatus,
} from '../services/api';

const STATUS_BADGE: Record<TaskStatus, string> = {
  pending: 'bg-surface-container-high text-on-surface-variant',
  in_progress: 'bg-secondary-container text-on-secondary-container',
  completed: 'bg-primary text-on-primary',
};

const STATUS_LABEL: Record<TaskStatus, string> = {
  pending: 'Pending',
  in_progress: 'In Progress',
  completed: 'Completed',
};

export const GuestPortalPage: React.FC = () => {
  const { user, loading: authLoading, logout } = useAuth();
  const { openAuthModal, showToast } = useOutletContext<LayoutOutletContext>();

  const [tasks, setTasks] = useState<StayTask[]>([]);
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [diningReservations, setDiningReservations] = useState<DiningReservationRecord[]>([]);
  const [statusFilter, setStatusFilter] = useState<'all' | TaskStatus>('all');
  const [dataLoading, setDataLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Create / Edit Task Form State
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<TaskCategory>('concierge');
  const [priority, setPriority] = useState<TaskPriority>('medium');
  const [status, setStatus] = useState<TaskStatus>('pending');
  const [dueDate, setDueDate] = useState('');
  const [savingTask, setSavingTask] = useState(false);

  const loadPortalData = useCallback(async () => {
    if (!user) return;
    setDataLoading(true);
    setErrorMsg(null);
    try {
      const [tasksRes, bookingsRes, diningRes] = await Promise.all([
        api.tasks.list({ status: statusFilter }),
        api.bookings.listMine(),
        api.diningReservations.listMine(),
      ]);
      setTasks(tasksRes.tasks);
      setBookings(bookingsRes.bookings);
      setDiningReservations(diningRes.reservations);
    } catch (err) {
      if (err instanceof ApiError) {
        setErrorMsg(err.message);
      } else {
        setErrorMsg('Unable to connect to the backend server.');
      }
    } finally {
      setDataLoading(false);
    }
  }, [user, statusFilter]);

  useEffect(() => {
    loadPortalData();
  }, [loadPortalData]);

  const resetForm = () => {
    setEditingTaskId(null);
    setTitle('');
    setDescription('');
    setCategory('concierge');
    setPriority('medium');
    setStatus('pending');
    setDueDate('');
  };

  const handleTaskSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingTask(true);
    setErrorMsg(null);
    try {
      if (editingTaskId) {
        const res = await api.tasks.update(editingTaskId, {
          title,
          description,
          category,
          priority,
          status,
          dueDate,
        });
        setTasks((prev) => prev.map((t) => (t._id === editingTaskId ? res.task : t)));
        showToast('Stay request updated');
      } else {
        const res = await api.tasks.create({
          title,
          description,
          category,
          priority,
          dueDate,
        });
        setTasks((prev) => [res.task, ...prev]);
        showToast('Stay request added to your itinerary');
      }
      resetForm();
    } catch (err) {
      setErrorMsg(
        err instanceof ApiError
          ? err.details?.[0]?.message || err.message
          : 'Failed to save request.'
      );
    } finally {
      setSavingTask(false);
    }
  };

  const handleCycleStatus = async (task: StayTask) => {
    const nextStatus: TaskStatus =
      task.status === 'pending'
        ? 'in_progress'
        : task.status === 'in_progress'
        ? 'completed'
        : 'pending';
    try {
      const res = await api.tasks.update(task._id, { status: nextStatus });
      setTasks((prev) => prev.map((t) => (t._id === task._id ? res.task : t)));
      showToast(`Marked as ${STATUS_LABEL[nextStatus]}`);
    } catch (err) {
      showToast(err instanceof ApiError ? err.message : 'Could not update status');
    }
  };

  const handleDeleteTask = async (taskId: string) => {
    try {
      await api.tasks.remove(taskId);
      setTasks((prev) => prev.filter((t) => t._id !== taskId));
      if (editingTaskId === taskId) resetForm();
      showToast('Stay request removed');
    } catch (err) {
      showToast(err instanceof ApiError ? err.message : 'Could not delete request');
    }
  };

  const handleStartEdit = (task: StayTask) => {
    setEditingTaskId(task._id);
    setTitle(task.title);
    setDescription(task.description || '');
    setCategory(task.category);
    setPriority(task.priority);
    setStatus(task.status);
    setDueDate(task.dueDate || '');
  };

  const handleCancelBooking = async (bookingId: string) => {
    try {
      await api.bookings.cancel(bookingId);
      setBookings((prev) => prev.filter((b) => b._id !== bookingId));
      showToast('Booking cancelled');
    } catch (err) {
      showToast(err instanceof ApiError ? err.message : 'Could not cancel booking');
    }
  };

  if (authLoading) {
    return (
      <div className="max-w-4xl mx-auto px-margin py-space-2xl text-center">
        <p className="font-body-md text-on-surface-variant">Restoring your royal stay session...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-3xl mx-auto px-margin md:px-margin-tablet py-space-2xl flex flex-col items-center text-center gap-space-md">
        <div className="w-16 h-16 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shadow-sm">
          <Icon name="concierge" className="text-[32px]" />
        </div>
        <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-semibold">
          Royal Guest Portal
        </span>
        <h1 className="font-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-headline-lg-mobile text-on-surface">
          Personal Stay Itinerary & Requests
        </h1>
        <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
          Sign in or register as a Royal Guest to manage bespoke concierge requests, itinerary tasks, suite bookings, and dining reservations.
        </p>
        <button
          type="button"
          onClick={openAuthModal}
          className="h-12 px-space-xl rounded-lg bg-primary text-on-primary hover:bg-surface-tint transition-colors font-label-md text-label-md uppercase tracking-widest font-semibold flex items-center gap-2 shadow-md"
        >
          <Icon name="login" className="text-[18px] text-secondary-fixed" />
          Sign In or Register
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto w-full px-margin md:px-margin-tablet py-space-lg flex flex-col gap-space-xl">
      {/* Guest Header */}
      <section className="bg-surface-container-high rounded-xl p-space-md md:p-space-lg flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm shadow-sm">
        <div>
          <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-semibold">
            Royal Guest Portal
          </span>
          <h1 className="font-headline-md text-headline-md text-on-surface mt-0.5">
            Khamma Ghani, {user.name}
          </h1>
          <p className="font-body-md text-body-md text-on-surface-variant">{user.email}</p>
        </div>
        <button
          type="button"
          onClick={() => {
            logout();
            showToast('Signed out');
          }}
          className="h-10 px-space-md rounded-lg bg-surface-container-lowest text-on-surface hover:bg-surface transition-colors font-label-md text-label-md uppercase tracking-wider font-semibold flex items-center gap-1.5 self-start sm:self-auto"
        >
          <Icon name="logout" className="text-[18px] text-secondary" />
          Sign Out
        </button>
      </section>

      {errorMsg && (
        <div className="p-space-sm rounded-lg bg-error-container text-on-error-container font-body-md">
          {errorMsg}
        </div>
      )}

      {/* Stay Requests / Tasks CRUD */}
      <section className="grid grid-cols-1 lg:grid-cols-5 gap-space-lg items-start">
        {/* Form */}
        <form
          onSubmit={handleTaskSubmit}
          className="lg:col-span-2 bg-surface-container-lowest rounded-xl p-space-md shadow-md flex flex-col gap-space-sm"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-headline-sm text-headline-sm text-on-surface">
              {editingTaskId ? 'Edit Concierge Request' : 'New Stay Request'}
            </h2>
            {editingTaskId && (
              <button
                type="button"
                onClick={resetForm}
                className="font-label-sm text-label-sm uppercase text-secondary hover:underline"
              >
                Cancel Edit
              </button>
            )}
          </div>

          <div className="flex flex-col gap-1">
            <label className="font-label-sm text-label-sm uppercase text-on-surface-variant font-semibold">
              Request Title *
            </label>
            <input
              type="text"
              required
              minLength={2}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Arrange vintage car pickup"
              className="h-11 px-3 rounded-lg bg-surface-container-low text-on-surface font-body-md focus:outline-none focus:ring-1 focus:ring-secondary"
            />
          </div>

          <div className="grid grid-cols-2 gap-space-xs">
            <div className="flex flex-col gap-1">
              <label className="font-label-sm text-label-sm uppercase text-on-surface-variant font-semibold">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as TaskCategory)}
                className="h-11 px-2 rounded-lg bg-surface-container-low text-on-surface font-body-md focus:outline-none"
              >
                <option value="concierge">Concierge</option>
                <option value="itinerary">Itinerary</option>
                <option value="dining">Dining</option>
                <option value="wellness">Wellness</option>
                <option value="general">General</option>
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label className="font-label-sm text-label-sm uppercase text-on-surface-variant font-semibold">
                Priority
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as TaskPriority)}
                className="h-11 px-2 rounded-lg bg-surface-container-low text-on-surface font-body-md focus:outline-none"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-space-xs">
            <div className="flex flex-col gap-1">
              <label className="font-label-sm text-label-sm uppercase text-on-surface-variant font-semibold">
                Target Date
              </label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="h-11 px-3 rounded-lg bg-surface-container-low text-on-surface font-body-md focus:outline-none"
              />
            </div>
            {editingTaskId && (
              <div className="flex flex-col gap-1">
                <label className="font-label-sm text-label-sm uppercase text-on-surface-variant font-semibold">
                  Status
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as TaskStatus)}
                  className="h-11 px-2 rounded-lg bg-surface-container-low text-on-surface font-body-md focus:outline-none"
                >
                  <option value="pending">Pending</option>
                  <option value="in_progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-1">
            <label className="font-label-sm text-label-sm uppercase text-on-surface-variant font-semibold">
              Notes
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Flight details, allergies, preferred timing..."
              className="p-3 rounded-lg bg-surface-container-low text-on-surface font-body-md focus:outline-none focus:ring-1 focus:ring-secondary"
            />
          </div>

          <button
            type="submit"
            disabled={savingTask}
            className="h-11 mt-1 rounded-lg bg-primary text-on-primary hover:bg-surface-tint transition-colors font-label-md text-label-md uppercase tracking-widest font-semibold flex items-center justify-center gap-2 disabled:opacity-60"
          >
            <Icon name={editingTaskId ? 'save' : 'add_task'} className="text-[18px] text-secondary-fixed" />
            {savingTask
              ? 'Saving...'
              : editingTaskId
              ? 'Update Request'
              : 'Add Request'}
          </button>
        </form>

        {/* Task List */}
        <div className="lg:col-span-3 flex flex-col gap-space-sm">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h2 className="font-headline-sm text-headline-sm text-on-surface">
              Your Itinerary & Requests ({tasks.length})
            </h2>
            <div className="flex items-center gap-1 overflow-x-auto">
              {(['all', 'pending', 'in_progress', 'completed'] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={`px-3 py-1 rounded-full font-label-sm text-label-sm uppercase tracking-wider transition-colors ${
                    statusFilter === status
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                  }`}
                >
                  {status === 'all' ? 'All' : STATUS_LABEL[status]}
                </button>
              ))}
            </div>
          </div>

          {dataLoading ? (
            <div className="p-space-lg rounded-xl bg-surface-container-low text-on-surface-variant">
              Loading your requests...
            </div>
          ) : tasks.length === 0 ? (
            <div className="p-space-lg rounded-xl bg-surface-container-low text-on-surface-variant text-center">
              No concierge requests yet. Add one using the form to coordinate your stay.
            </div>
          ) : (
            <div className="flex flex-col gap-space-sm">
              {tasks.map((task) => (
                <article
                  key={task._id}
                  className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col gap-space-xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-col gap-0.5">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span
                          className={`px-2 py-0.5 rounded-full font-label-sm text-label-sm uppercase font-semibold ${
                            STATUS_BADGE[task.status]
                          }`}
                        >
                          {STATUS_LABEL[task.status]}
                        </span>
                        <span className="font-label-sm text-label-sm uppercase text-secondary font-semibold">
                          {task.category} • {task.priority}
                        </span>
                        {task.dueDate && (
                          <span className="font-label-sm text-label-sm text-on-surface-variant">
                            {task.dueDate}
                          </span>
                        )}
                      </div>
                      <h3
                        className={`font-title-md text-title-md text-on-surface mt-1 ${
                          task.status === 'completed' ? 'line-through opacity-70' : ''
                        }`}
                      >
                        {task.title}
                      </h3>
                    </div>

                    <div className="flex items-center gap-1 flex-shrink-0">
                      <button
                        type="button"
                        onClick={() => handleCycleStatus(task)}
                        title="Cycle status"
                        aria-label={`Change status for ${task.title}`}
                        className="w-8 h-8 rounded-lg bg-surface-container text-on-surface hover:bg-secondary-container flex items-center justify-center"
                      >
                        <Icon name="sync" className="text-[18px]" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleStartEdit(task)}
                        title="Edit request"
                        aria-label={`Edit ${task.title}`}
                        className="w-8 h-8 rounded-lg bg-surface-container text-on-surface hover:bg-surface-container-high flex items-center justify-center"
                      >
                        <Icon name="edit" className="text-[18px]" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteTask(task._id)}
                        title="Delete request"
                        aria-label={`Delete ${task.title}`}
                        className="w-8 h-8 rounded-lg bg-surface-container text-error hover:bg-error-container flex items-center justify-center"
                      >
                        <Icon name="delete" className="text-[18px]" />
                      </button>
                    </div>
                  </div>

                  {task.description && (
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      {task.description}
                    </p>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Bookings & Dining Reservations */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-space-lg">
        <div className="bg-surface-container-low rounded-xl p-space-md flex flex-col gap-space-sm">
          <h2 className="font-headline-sm text-headline-sm text-on-surface">
            Suite & Package Bookings ({bookings.length})
          </h2>
          {bookings.length === 0 ? (
            <p className="font-body-md text-on-surface-variant">No suite bookings linked to your account yet.</p>
          ) : (
            bookings.map((b) => (
              <div
                key={b._id}
                className="bg-surface-container-lowest rounded-lg p-space-sm shadow-sm flex items-start justify-between gap-2"
              >
                <div>
                  <span className="font-title-md text-[15px] text-on-surface block">{b.title}</span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    {b.checkIn} → {b.checkOut} • {b.guests}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCancelBooking(b._id)}
                  className="px-2.5 py-1 rounded bg-error-container text-on-error-container font-label-sm text-label-sm uppercase"
                >
                  Cancel
                </button>
              </div>
            ))
          )}
        </div>

        <div className="bg-surface-container-low rounded-xl p-space-sm md:p-space-md flex flex-col gap-space-sm">
          <h2 className="font-headline-sm text-headline-sm text-on-surface">
            Dining Reservations ({diningReservations.length})
          </h2>
          {diningReservations.length === 0 ? (
            <p className="font-body-md text-on-surface-variant">No dining reservations linked to your account yet.</p>
          ) : (
            diningReservations.map((r) => (
              <div
                key={r._id}
                className="bg-surface-container-lowest rounded-lg p-space-sm shadow-sm flex items-center justify-between gap-2"
              >
                <div>
                  <span className="font-title-md text-[15px] text-on-surface block">{r.venue}</span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    {r.date} at {r.time} • {r.partySize}
                  </span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm uppercase font-semibold">
                  {r.status}
                </span>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
};

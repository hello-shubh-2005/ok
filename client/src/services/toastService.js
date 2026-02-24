import toast from 'react-hot-toast';

export const toastService = {
  success: (message) =>
    toast.success(message, {
      duration: 3000,
      position: 'top-right',
      style: {
        background: '#10B981',
        color: '#fff',
      },
    }),

  error: (message) =>
    toast.error(message, {
      duration: 3000,
      position: 'top-right',
      style: {
        background: '#EF4444',
        color: '#fff',
      },
    }),

  loading: (message) =>
    toast.loading(message, {
      position: 'top-right',
    }),

  info: (message) =>
    toast(message, {
      duration: 3000,
      position: 'top-right',
      style: {
        background: '#3B82F6',
        color: '#fff',
      },
    }),

  promise: (promise, messages) =>
    toast.promise(promise, messages, {
      position: 'top-right',
    }),
};

export default toastService;
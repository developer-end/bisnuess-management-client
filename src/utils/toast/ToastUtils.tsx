import {toast} from 'react-toastify'

// Function to show success toast
export const showSuccessToast = (message :string) => {
  toast.success(message);
};

// Function to show error toast
export const showErrorToast = (message:string) => {
  toast.error(message);
};

// Function to show warning toast
export const showWarningToast = (message:string) => {
  toast.warning(message);
};

// Function to show warning toast
export const showInfoToast = (message:string) => {
  toast.info(message);
};

// Function to show update toast
export const showUpdateToast = (message:string) => {
  toast.update(message);
};

// Function to show Done toast
export const showDoneToast = (message:string) => {
  toast.done(message);
};

// Function to show update toast
export const showLoadingToast = (message:string) => {
  toast.loading(message);
};

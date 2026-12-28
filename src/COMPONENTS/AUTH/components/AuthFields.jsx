import { useId, useState } from "react";
import { Icon } from "@iconify/react";

export const TextField = ({ label, icon, action, children, ...input }) => {
  const id = useId();
  return (
    <div>
      <div className='mb-1.5 flex items-center justify-between'>
        <label htmlFor={id} className='font-semibold'>{label}</label>
        {action}
      </div>
      <div className='group relative'>
        <Icon icon={icon} width={20} height={20} className='pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 transition-colors group-focus-within:text-tomato-dark' />
        <input id={id} required className={`field pl-12 ${children ? "pr-14" : ""}`} {...input} />
        {children}
      </div>
    </div>
  );
};

export const PasswordField = (props) => {
  const [visible, setVisible] = useState(false);
  return (
    <TextField icon='lucide:lock' {...props} type={visible ? "text" : "password"}>
      <button
        type='button'
        onClick={() => setVisible((shown) => !shown)}
        aria-label={visible ? "Hide password" : "Show password"}
        className='absolute right-1 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-lg text-gray-500 hover:text-ink'
      >
        <Icon icon={visible ? "lucide:eye-off" : "lucide:eye"} width={20} height={20} />
      </button>
    </TextField>
  );
};

export const SubmitButton = ({ loading, loadingText, children }) => (
  <button type='submit' disabled={loading} className='btn-primary mt-2 min-h-14 w-full text-lg'>
    {loading && <Icon icon='lucide:loader-circle' className='animate-spin' width={20} height={20} />}
    {loading ? loadingText : children}
  </button>
);

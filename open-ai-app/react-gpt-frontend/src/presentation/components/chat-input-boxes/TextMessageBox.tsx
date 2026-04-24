import { useState } from "react";

type TextMessageBoxProps = {
  onSendMessage: (message: string) => void;
  placeholder?: string;
  disabledCorrections?: boolean;
}

export const TextMessageBox = ({
  onSendMessage,
  placeholder,
  disabledCorrections = false,
}: TextMessageBoxProps) => {
  const [message, setMessage] = useState<string>('');

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>): void => {
    e.preventDefault();
    if (message.trim().length === 0) return;
    onSendMessage(message);
    setMessage('');
  };

  return (
    <form
      className="flex flex-row items-center h-16 rounded-xl bg-white w-full px-4"
      onSubmit={handleSubmit}
    >
      <div className="grow">
        <div className="relative w-full">
          <input 
            autoFocus 
            type="text" 
            name="message" 
            id="message"
            className="flex w-full border rounded-xl text-gray-800 focus:outline-none focus:border-indigo-300 pl-4 h-10"
            onChange={(e) => setMessage(e.target.value)}
            value={message}
            placeholder={placeholder}
            autoComplete={disabledCorrections ? 'on' : 'off'}
            autoCorrect={disabledCorrections ? 'on' : 'off'}
            spellCheck={disabledCorrections ? 'true' : 'false'}
          />
        </div>
      </div>
      <div className="ml-4">
        <button className="btn-primary">
          <span className="mr-2">
            Enviar
          </span>
          <i className="fa-regular fa-paper-plane"></i>
        </button>
      </div>
    </form>
  );
};

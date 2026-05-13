import { useState, type SubmitEvent } from "react";

interface TextMessageBoxProps {
  onSendMessage: (message: string) => void;
  placeholder?: string;
  disabledCorrections?: boolean;
}

export const TextMessageBox = ({
  onSendMessage,
  placeholder,
  disabledCorrections,
}: TextMessageBoxProps) => {
    const [message, setMessage] = useState<string>('');
  const handleSendMessage = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (message.trim().length === 0) return;
    onSendMessage(message);
    setMessage('');
  };

  return (
    <form
      onSubmit={handleSendMessage}
      className="flex flex-row items-center h-16 rounded-xl bg-white w-full px-4"
    >
      <div className="grow">
        <div className="relative full">
          <input
            type="text"
            name="message"
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="flex w-full border rounded-md text-gray-800 focus:outline-none focus:border-indigo-300 pl-4 h-10"
            placeholder={placeholder}
            autoComplete={disabledCorrections ? "on" : "off"}
            autoCorrect={disabledCorrections ? "on" : "off"}
            spellCheck={disabledCorrections ? "true" : "false"}
          />
        </div>
      </div>
        <div className="ml-4">
            <button className="btn-primary">
                <span className="mr-2">Enviar</span>
                <i className="fa-regular fa-paper-plane"></i>
            </button>
        </div>
    </form>
  );
};

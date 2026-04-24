import { useState } from "react";

type TextMessageBoxWithSelectProps = {
  onSendMessage: (message: string, selectedOption: string) => void;
  placeholder?: string;
  disabledCorrections?: boolean;
  options: Option[];
}

type Option = {
  id: string;
  text: string;
}

export const TextMessageBoxWithSelect = ({
  onSendMessage,
  placeholder,
  disabledCorrections = false,
  options, 
}: TextMessageBoxWithSelectProps) => {
  const [message, setMessage] = useState<string>('');
  const [selectedOption, setSelectedOption] = useState<string>('');

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>): void => {
    e.preventDefault();
    if (message.trim().length === 0) return;
    if (selectedOption.trim().length === 0) return;
    onSendMessage(message, selectedOption);
    setMessage('');
  };

  return (
    <form
      className="flex flex-row items-center h-16 rounded-xl bg-white w-full px-4"
      onSubmit={handleSubmit}
    >
      <div className="grow">
        <div className="flex">
          <input 
            autoFocus 
            type="text" 
            name="message" 
            id="message"
            className="w-full border rounded-xl text-gray-800 focus:outline-none focus:border-indigo-300 pl-4 h-10"
            onChange={(e) => setMessage(e.target.value)}
            value={message}
            placeholder={placeholder}
            autoComplete={disabledCorrections ? 'on' : 'off'}
            autoCorrect={disabledCorrections ? 'on' : 'off'}
            spellCheck={disabledCorrections ? 'true' : 'false'}
          />
          <select 
            name="select" 
            id="select"
            className="w-2/5 ml-5 border rounded-xl text-gray-800 focus:outline-none focus:border-indigo-300 pl-4 h-10"
            value={selectedOption}
            onChange={(e) => setSelectedOption(e.target.value)}
          >
            <option value={""}>Seleccione una opcion</option>
            {options.map((option) => (
              <option value={option.id} key={option.id} >{option.text}</option>
            ))}
          </select>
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

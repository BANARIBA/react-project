import { useRef, useState, type SubmitEvent } from "react";

interface TextMessageBoxFileProps {
  onSendMessage: (message: string) => void;
  placeholder?: string;
  disabledCorrections?: boolean;
  aceptFileTypes?: string[]; // e.g., ['.pdf', '.docx']
}

export const TextMessageBoxFile = ({
  onSendMessage,
  placeholder,
  disabledCorrections,
  aceptFileTypes,
}: TextMessageBoxFileProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [message, setMessage] = useState<string>("");
  const [file, setFile] = useState<File | null | undefined>(null);

  const handleSendMessage = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (message.trim().length === 0) return;
    onSendMessage(message);
  };

  return (
    <form
      onSubmit={handleSendMessage}
      className="flex flex-row items-center h-16 rounded-xl bg-white w-full px-4"
    >
      <div className="mr-3">
        <button
          type="button"
          className="flex items-center justify-center text-gray-500 hover:text-gray-700"
          onClick={() => fileInputRef.current?.click()}
        >
          <i className="fa-solid fa-paperclip text-xl"></i>
        </button>
        <input
          ref={fileInputRef}
          accept={aceptFileTypes?.join(",")}
          type="file"
          onChange={(e) => setFile(e.target.files?.item(0))}
          className="hidden"
        />
      </div>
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
        <button className="btn-primary" disabled={!file}>
          {
            !file ? (<span className="mr-2">Enviar</span>) : (
              <span className="mr-2">{file.name.substring(0,15) + '...'}</span>
            )
          }
          <i className="fa-regular fa-paper-plane"></i>
        </button>
      </div>
    </form>
  );
};

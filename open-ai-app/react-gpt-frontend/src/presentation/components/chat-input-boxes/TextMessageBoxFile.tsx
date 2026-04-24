import { useRef, useState } from "react";

type TextMessageBoxFileProps = {
  onSendMessage: (message: string) => void;
  placeholder?: string;
  disabledCorrections?: boolean;
  accept?: string;
}

export const TextMessageBoxFile = ({
  onSendMessage,
  placeholder,
  disabledCorrections = false,
  accept, // image/*
}: TextMessageBoxFileProps) => {
  const inputFileRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState<string>("");
  const [selectedFile, setSelectedFile] = useState<File | null | undefined>(
    null,
  );
  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>): void => {
    e.preventDefault();
    if (message.trim().length === 0) return;
    onSendMessage(message);
    setMessage("");
  };

  return (
    <form
      className="flex flex-row items-center h-16 rounded-xl bg-white w-full px-4"
      onSubmit={handleSubmit}
    >
      <div className="mr-3">
        <button
          type="button"
          className="flex items-center justify-center text-gray-400 hover:text-gray-600"
          onClick={() => inputFileRef.current?.click()}
        >
          <i className="fa-solid fa-paperclip text-xl"></i>
        </button>
        <input
          hidden
          type="file"
          name="file"
          id="file"
          ref={inputFileRef}
          accept={accept}
          onChange={(e) => setSelectedFile(e.target.files?.item(0))}
        />
      </div>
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
            autoComplete={disabledCorrections ? "on" : "off"}
            autoCorrect={disabledCorrections ? "on" : "off"}
            spellCheck={disabledCorrections ? "true" : "false"}
          />
        </div>
      </div>
      <div className="ml-4">
        <button className="btn-primary" disabled={!selectedFile}>
          {(!selectedFile) 
            ?
            (<span className="mr-2">Enviar</span>)
            :
            (<span className="mr-2">{selectedFile.name.substring(0,10)}...</span>)
          }
          <i className="fa-regular fa-paper-plane"></i>
        </button>
      </div>
    </form>
  );
};

import { useState } from "react";
import { GptMessage } from "../../shared/components/chat-bubbles/GptMessage";
import { MyMessage } from "../../shared/components/chat-bubbles/MyMessage";
import { TextMessageBox } from "../../shared/components/chat-inpur-boxes/TextMessageBox";
import { TypingLoader } from "../../shared/components/loaders/TypingLoader";

interface Message {
  text: string;
  isGPT: boolean;
}

export const OrthographyPage = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [messages, setMessages] = useState<Message[]>([]);

  const handlePost = async (text: string) => {
    setIsLoading(true);
    setMessages((prev) => [...prev, { text: text, isGPT: false }]);
    //  todo: usecase
    setIsLoading(false);
  }

  return (
    <div className="chat-container">
      <div className="chat-messages">
        <div className="grid grid-cols-12 gap-y-2">
          {/* Bienvenida */}
          <GptMessage text="Hola puedes escribir tus textos aqui para ser corregidos" />

          {messages.map((message, index) =>
            message.isGPT ? (
              <GptMessage key={index} text="Esto es de open ai" />
            ) : (
              <MyMessage key={index} text={message.text} />
            ),
          )}
          {isLoading && (
            <div className="col-start-1 col-end-12 fade-in">
              <TypingLoader />
            </div>
          )}
        </div>
      </div>
      <TextMessageBox
        onSendMessage={handlePost}
        placeholder="Escribe aqui lo que desea"
        disabledCorrections={true}
      />
    </div>
  );
};

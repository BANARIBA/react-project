import { useState } from "react";
import { GptMessage } from "../../shared/components/chat-bubbles/GptMessage";
import { MyMessage } from "../../shared/components/chat-bubbles/MyMessage";
import { TextMessageBox } from "../../shared/components/chat-inpur-boxes/TextMessageBox";
import { TypingLoader } from "../../shared/components/loaders/TypingLoader";
import { prosConsDiscusserAIAgent } from "./services/pros-cons-discusser.service";

interface Message {
  text: string;
  isGPT: boolean;
}

export const ProsConsPage = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [messages, setMessages] = useState<Message[]>([]);

  const handlePost = async (text: string) => {
    setIsLoading(true);
    setMessages((prev) => [...prev, { text: text, isGPT: false }]);
    //  todo: usecase
    const data = await prosConsDiscusserAIAgent(text);
    if (!data.ok) {
      setMessages((prev) => [...prev, { text: data.content, isGPT: true }]);
    } else {
      setMessages((prev) => [...prev, { text: data.content, isGPT: true }]);
    }
    setIsLoading(false);
  };

  return (
    <div className="chat-container">
      <div className="chat-messages">
        <div className="grid grid-cols-12 gap-y-2">
          {/* Bienvenida */}
          <GptMessage text="Hola puedes escribir lo que sea que desees discutir o comparar desde mi punto de vista" />

          {messages.map((message, index) =>
            message.isGPT ? (
              <GptMessage key={index} text={message.text} />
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

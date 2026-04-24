import { useState } from "react";
import { GptMessage } from "../../components/chat-bubbles/GptMessage";
import { MyMessage } from "../../components/chat-bubbles/MyMessage";
import { TypingLoader } from "../../components/loaders/TypingLoader";
import { TextMessageBox } from "../../components/chat-input-boxes/TextMessageBox";
import { consProsUseCase } from "../../../core/use-cases";

type Message = {
  text: string;
  isGpt: boolean;
};

export const ProsConsPage = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [messages, setMessages] = useState<Message[]>([]);

  const handlePost = async (text: string): Promise<void> => {
    setIsLoading(true);
    setMessages((prev) => [...prev, { text: text, isGpt: false }]);
    const data = await consProsUseCase(text);
    if (!data.ok) {
      setMessages((prev) => [
        ...prev,
        { text: 'No se pudo realizar la comparativa', isGpt: true }
      ]);
    } else {
      setMessages((prev) => [
        ...prev,
        {
          text: data.message,
          isGpt: true,
          info: {
            errors: data.errors,
            message: data.message,
            userScore: data.useScore,
          },
        },
      ]);
    }
    setIsLoading(false);
  };

  return (
    <div className="chat-container">
      <div className="chat-messages">
        <div className="grid grid-cols-12 gap-y-2">
          {/* Bienvenidos */}
          <GptMessage text="Hola, puedes escribir lo que sea que quierar comparar y te de mi punto de vista." />
          {messages.map((message, index) =>
            message.isGpt ? (
              <GptMessage key={index} text={message.text} />
            ) : (
              <MyMessage key={index} text={message.text} />
            ),
          )}
          {isLoading && (
            <div className="col-start-1 col-end-12 fade-in">
              <TypingLoader className="fade-in" />
            </div>
          )}
        </div>
      </div>
      <TextMessageBox
        onSendMessage={handlePost}
        placeholder="Escribe lo que deseas aqui"
        disabledCorrections={true}
      />
    </div>
  );
};

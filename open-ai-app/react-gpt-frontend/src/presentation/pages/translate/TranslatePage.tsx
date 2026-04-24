import { useState } from "react";
import { GptMessage } from "../../components/chat-bubbles/GptMessage";
import { MyMessage } from "../../components/chat-bubbles/MyMessage";
import { TypingLoader } from "../../components/loaders/TypingLoader";
import { TextMessageBoxWithSelect } from "../../components/chat-input-boxes/TextMessageBoxWithSelect";
import { languages } from "./consts";
import { translateTextUseCase } from "../../../core/use-cases";

type Message = {
  text: string;
  isGpt: boolean;
};

export const TranslatePage = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [messages, setMessages] = useState<Message[]>([]);

  const handlePost = async (
    text: string,
    selectedOption: string,
  ): Promise<void> => {
    setIsLoading(true);
    const newMessage = `Traduce: "${text}" al idiona ${selectedOption}`;
    setMessages((prev) => [...prev, { text: newMessage, isGpt: false }]);
    // TODO: USE CASE
    const data = await translateTextUseCase(newMessage, selectedOption);
    if (!data) {
      setMessages((prev) => [
        ...prev,
        { text: "No se pudo realizar la traduccion", isGpt: true },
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
          <GptMessage text="Que quieres que traduzca hoy?." />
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
      <TextMessageBoxWithSelect
        onSendMessage={handlePost}
        placeholder="Seleccione el idioma que quiere traducir"
        options={languages}
      />
    </div>
  );
};

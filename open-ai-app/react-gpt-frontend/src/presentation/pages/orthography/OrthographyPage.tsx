import { useState } from "react";
import { GptMessage } from "../../components/chat-bubbles/GptMessage";
import { MyMessage } from "../../components/chat-bubbles/MyMessage";
import { TypingLoader } from "../../components/loaders/TypingLoader";
import { orthographyUseCase } from "../../../core/use-cases";
import { TextMessageBox } from "../../components/chat-input-boxes/TextMessageBox";
import { GptOrthographyMessage } from "../../components/chat-bubbles/GptOrthographyMessage";

type MessageInfo = {
  userScore: number;
  errors: string[];
  message: string;
};

type Message = {
  text: string;
  isGpt: boolean;
  info?: MessageInfo;
};

export const OrthographyPage = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [messages, setMessages] = useState<Message[]>([]);

  const handlePost = async (text: string): Promise<void> => {
    setIsLoading(true);
    setMessages((prev) => [...prev, { text: text, isGpt: false }]);
    // API
    const data = await orthographyUseCase(text);
    // console.log(data);
    if (!data.ok) {
      setMessages((prev) => [
        ...prev,
        { text: "No se pudo realizar la correccion ortografica", isGpt: true },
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
    // TODO: agregar mensaje isGpt: true
  };

  return (
    <div className="chat-container">
      <div className="chat-messages">
        <div className="grid grid-cols-12 gap-y-2">
          {/* Bienvenidos */}
          <GptMessage text="Hola, puedes escribir tu texto en espanol, y te ayudo con las correcciones." />
          {messages.map((message, index) =>
            message.isGpt ? (
              <GptOrthographyMessage 
                key={index}
                errors={message.info!.errors}
                message={message.info!.message}
                userScore={message.info!.userScore}  
              />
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
      {/* <TextMessageBoxFile
        onSendMessage={handlePost}
        placeholder="Escribe lo que deseas aqui"
        disabledCorrections={true}
      /> */}
      {/* <TextMessageBoxWithSelect
        onSendMessage={handlePost}
        options={[
          { id: "1", text: "Hola" },
          { id: "2", text: "Mundo" },
        ]}
      /> */}
    </div>
  );
};

import {Chatbot} from 'supersimpledev';
import React from 'react';
import './App.css'
import robotImage from './assets/robot.png';
import userImage from './assets/user.png';
import './index.css';
function ChatInput({chatMessages,setChatMessages})
            {
               const [inputText, setInputText] = React.useState(""); 
                
                function saveInputText(event)
                {
                    setInputText(event.target.value);
                }
                function handleKeyDown(e)
                {
                    if(e.key==='Enter')
                    {
                        e.preventDefault();//it prevents refreshing the page.
                        sendMessage();
                    }
                }
                function sendMessage()
                {
                    if(inputText.trim()==='')
                     {
                        return;
                     }
                    const newChatMessages= [
                       ...chatMessages,
                        {
                            message:inputText,
                            sender:'user',
                            id:crypto.randomUUID()
                        }
                    ];
                    const response=Chatbot.getResponse(inputText);//here we are using this function to get chatbot messages from user defined logic.
                    setChatMessages([
                        ...newChatMessages,
                        {
                            message:response,
                            sender:'robot',
                            id:crypto.randomUUID()
                        }
                    ]);
                    setInputText('');
                }
                return (
                    <div className="chat-input-container">
                        <input placeholder="Send a message to Chatbot" 
                         size="30" className="chat-input"
                         onChange={saveInputText}
                         value={inputText}
                         onKeyDown={handleKeyDown}
                        />
                        <button onClick={sendMessage}
                        className="send-button">send</button>
                    </div>
                )
            }
            function ChatMessage({message, sender})
            {
                //const message=props.message;
                //const sender=props.sender;
                //const {message , sender} = props;
               /* if(sender==='robot')
                {
                    return(
                    <div>
                       <img src="robot.png" width="50"></img>
                       {message}
                    </div>
                    )
                }*/
                return (
                    <div className={sender==='user'?'chat-message-user':'chat-message-robot'}>
                        {sender==='robot'&& <img src={robotImage} className="chat-messages-profile"/>}
                        <div className="chat-message-text">
                            {message}
                        </div>
                        {sender==='user' && <img src={userImage} className="chat-messages-profile"/>}
                    </div>
                )
            }
            function ChatMessages({chatMessages})
            {
                const chatMessageRef=React.useRef(null);
                React.useEffect(()=>{
                        const containerElem=chatMessageRef.current;
                        if(containerElem)
                         {
                            containerElem.scrollTop=containerElem.scrollHeight;
                         }
                },[chatMessages]);

                return(
                 <div className="chat-messages-container" ref={chatMessageRef}>
                  {chatMessages.map((chatMessage)=>
                    {
                        return(
                            <ChatMessage 
                            message={chatMessage.message}
                            sender={chatMessage.sender}
                            key={chatMessage.id}
                            />
                        )
                    })}
                    </div>
                )
            }
   function App()
            {   
                const[chatMessages,setChatMessages] = React.useState([
                    {
                        message:'hello chatbot',
                        sender:'user',
                        id:'id1'
                    },
                    {
                        message:"Hello!How can I help you?",
                        sender:'robot',
                        id:'id2'
                    },
                    {
                        message:'can you get me todays date?',
                        sender:'user',
                        id:'id3'
                    },
                    {
                        message:'Today is November 5',
                        sender:'robot',
                        id:'id4'
                    }
                ]);
                //const chatMessages=array[0];
                //const setChatMessages= array[1];
                //const [chatMessages, SetCharMessages]=array;as this is the array we use [] insetad of {}.
                return (
                <div className="app-container">
                    <ChatInput 
                        chatMessages={chatMessages}
                        setChatMessages={setChatMessages}
                    />
                    <ChatMessages
                      chatMessages={chatMessages}
                    />
                </div>
                )
            }
export default App;

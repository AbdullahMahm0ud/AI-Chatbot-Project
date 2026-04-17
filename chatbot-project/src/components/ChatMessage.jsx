import RobotProfileImage from '../assets/Robot.png'
import  UserProfileImage from '../assets/User.png'

export function ChatMessage({ message, sender}) {

  return (
    <div className={sender === 'User' ? 'chat-msg-user' : 'chat-msg-bot'}>
      {sender === "Bot" && <img className="chat-msg-profile" src={RobotProfileImage} />}
      <div className="chat-msg-text">{message}</div>
      {sender === "User" && <img className="chat-msg-profile" src={UserProfileImage} />}
    </div>
  )
}
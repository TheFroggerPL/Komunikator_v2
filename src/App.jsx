import { useEffect, useState } from 'react'
import './index.css'
import { supabase } from './lib/supabaseClient.js'
import { encrypt } from "caesar-cipher-js";
import { decrypt } from "caesar-cipher-js";

export default function MyApp() {

  function Logowanie() {
    return (
    <>
      {!user?(
        <div>
          <header>
            <h1>KOMUNIKATOR</h1>
          </header>
          <main>
            <section className='Reklama_1'>
              Reklama
            </section>
            <section className='Menu_log'>
              <h1>LOGOWANIE</h1><br/>
              <p>EMAIL</p><input type='email' value={email} onChange={(e) => setEmail(e.target.value)}></input>
              <p>NAZWA HASŁA</p><input type='password' value={password} onChange={(e) => setPassword(e.target.value)}></input><br/>
              <button className='guzik_log' onClick={logIn} disabled={loading || !email || !password}>ZALOGUJ</button><br/>
              <p>Jeżeli <b>NIE</b> posiadasz konta to możesz <p onClick={() => zmiania_zakladki("rejestruj")} className='rej-log'>Zarejestrować się~!</p></p>
              {error && <p style={{ color:"red"}}>{error}</p>}
              {loading?"Chwileczkę . . . ": ""}
            </section>
            <section className='Reklama_2'>
              Reklama
            </section>
          </main>
        </div>
      ):(Glowna_strona())}
        
    </>
    )
  }
  function Rejestracja() {
    return (
    <>
      {!user?(
        <div>
          <header>
          <h1>KOMUNIKATOR</h1>
        </header>
        <main>
          <section className='Reklama_1'>
            Reklama
          </section>
          <section className='Menu_rej'>
            <h1>REJESTRACJA</h1><br/>
            <p>NAZWA UŻYTKOWNIKA</p><input type='text' value={username} onChange={e => setUsername(e.target.value)}></input>
            <p>EMAIL</p><input type='text' value={email} onChange={(e) => setEmail(e.target.value)}></input>
            <p>NAZWA HASŁA</p><input type='password' value={password} onChange={e => setPassword(e.target.value)}></input><br/>
            <button className='guzik_log' onClick={signUp} disabled={loading || !email || !password}>ZAREJESTRUJ </button><br/>
            <p>Jeżeli <b>JUŻ</b> posiadasz konto to możesz <p onClick={() => zmiania_zakladki("loguj")} className='rej-log'>Zalogować się~!</p></p>
            {error && <p style={{ color:"red"}}>{error}</p>}
            {loading?"Chwileczkę . . . ": ""}
          </section>
          <section className='Reklama_2'>
            Reklama
          </section>
        </main>
        </div>
      ):(Glowna_strona())}
    
    </>
    )
  }
  function Glowna_strona() {
    return(
      <>
        <header>
          <h1>KOMUNIKATOR</h1>
        </header>
        <main>
          <section className='Menu_kom'>
            <section className='kontakty'>
              <section className='znajomi_1'>
                <h2>ZNAJOMI</h2>
              </section>
              <section className='znajomi_2'>
                {friend_request.map((requestt) => (
                  <section className='znajomi_2-5' id='kontakty' key={requestt.id}>
                    <h3>{requestt.To}</h3>
                  </section>
                ))}
              </section>
              <section className='znajomi_3'>
                <p style={{ fontWeight: 'bold' , fontSize: '25px'}}>DODAJ ZNAJOMEGO</p>
                <p>Nazwa użytkownika</p><input type='text' value={sent_friend_request} onChange={e => setSent_friend_request(e.target.value)}></input><br/>
                <button onClick={addfriend} disabled={!sent_friend_request}>DODAJ</button>
              </section>
            </section>
            <section className='czat'>
              <section style={{ display: 'flex', width: '90%', marginLeft: 'auto', marginRight: 'auto', paddingTop: '1rem'}}>
                <section className='stworzenie_chatu'>
                    <h2>DODAJ USERS</h2>
                    <input type='text' value={add_users} onChange={e => setAdd_users(e.target.value)}></input>
                    <button onClick={addUsers} disabled={!add_users}>DODAJ</button>
                    <button onClick={createChat}>STWÓRZ</button>
                    <section className='stworzenie_chatu_2' style={{ display: 'flex'}}>
                      <p>Osoby dod.: </p>
                      {user_array.map((user) => (
                        <section className='stworzenie_chatu_2-1' key={user}>
                          <p>{user}</p>
                        </section>
                      ))}
                    </section>
                </section>
                <section className='stworzenie_chatu_3'>
                    <h2>NAZWA CZATU</h2>
                    <input type='text' value={chat} onChange={e => setChat(e.target.value)}></input>
                </section>
                <section className='uzytkownik'>
                    {users.map((user) => (
                      <section className='uzytkownik_2' key={user.id}>
                        <h2>Witaj {user.Username}!</h2>
                      </section>

                    ))}
                    <button onClick={logout} disabled={loading }>{loading?"Chwileczkę . . . ": "WYLOGUJ"}</button>
                  </section>
                </section>
              <section style={{ display: 'flex', width: '100%'}}>
              <section className='kanaly'>
                <h1>KANAŁY</h1>
                <section className='kanaly_2'>
                    {chats.map((chatts) => (
                      <section className='kanaly_2-1' key={chatts.id} onClick={() => setCurrentChat(chatts.id)}>
                        <p>{chatts.name}</p>
                      </section>
                    ))}
                </section>
              </section>
                <section className='glowne_okno'>
                  <section className='rozmowa1'>
                    {messages.map((message) => (
                      <section className={message.who_sent === user.id ? 'wiadomosc1' : 'wiadomosc2'} key={message.id}>
                        <h3>{message.sender_name}</h3>
                        <p>{decrypt(message.message, 10)}</p>
                      </section>
                    ))}
                  </section>
                  <section className='rozmowa2'>
                    <input type='text' value={newMessage} onChange={(e) => setNewMessage(e.target.value)}></input>
                    <button onClick={sendMessage}>WYŚLIJ</button>
                  </section>
                </section>
              </section>
            </section>
          </section>
          
        </main>
      </>
    )
  }

  const [zakladka , zmiania_zakladki] = useState("rejestruj");
  const zakladki = {
    loguj: Logowanie,
    rejestruj: Rejestracja
  }
 
  const [username, setUsername] = useState("");
  const [username2, setUsername2] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState([]);
  const [friend_request, setFriend_request] = useState([]);
  const [sent_friend_request, setSent_friend_request] = useState("");
  const [add_users, setAdd_users] = useState("");
  const [user_array, setUser_array] = useState([]);
  const [chat, setChat] = useState("");
  const [chats, setChats] = useState([]);
  const [currentChat, setCurrentChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");

  console.log("Current chat ID:", currentChat);

  useEffect(() => {
    if (currentChat === null) {
      setMessages([]);
      return;
    }
    let ignore = false
    const load = async () => {
      const {data, error} = await supabase
      .from('Messages')
      .select('*')
      .order('created_at', { ascending: true })
      .eq('id_Chats', currentChat)
      if (error) {console.log("Error", error); return;}
      if (ignore === false) {
        setMessages(data)
      }
    }
    load()
    return () => {
      ignore = true
    }
  }, [currentChat])


  const signUp = async()=> {
    setError("");
    setLoading(true);
    const {data, error} = await supabase.auth.signUp({email, password, options: {data: {username}}});
    setLoading(false);

    if (error) return setError(error.message);
    setUser(data.user ?? null);
  }

  const logIn = async()=> {
    setError("");
    setLoading(true);
    const {data, error} = await supabase.auth.signInWithPassword({email, password});
    setLoading(false);

    if (error) return setError(error.message);

    setUser(data.user ?? null);
  }

  const logout = async()=> {
    setError("");
    setLoading(true);
    const {data, error} = await supabase.auth.signOut({email, password});
    setLoading(false);

    if (error) return setError(error.message);

    setUser(data.user ?? null);
  }
  const addfriend = async()=> {
    setError("");
    setLoading(true);
    const {data: data2, error: error2} = await supabase.rpc('find_user', { checking: sent_friend_request })
    if (data2 == true) {
    const {data, error} = await supabase
    .from('Friend_requests')
    .insert({Username: username2,To: sent_friend_request ,Status: "pending", id_user_checker: user.id})
    .select('*')
    .eq('id_user_checker', user.id)
    setLoading(false);
    if (error) return setError(error.message);
    if (data) {console.log('Friend request sent successfully:', data);}
    }
    if (error2) {
      console.log(error2);
  }
}
  const addUsers = async()=> {
    setError("");
    setLoading(true);
    const {data, error} = await supabase.rpc('find_user', { checking: add_users })
    if (error) return setError(error.message);
    if (data == true) {
      setUser_array([...user_array, add_users]);
      setAdd_users("");
  }
    if (data == false) {
      console.log("Nie ma takiego użytkownika");
  }
    setLoading(false);
}
  const createChat = async()=> {
    setError("");
    setLoading(true);
    const {data, error} = await supabase.rpc('creating_chat', { chat_name: chat, usernames: user_array })
    setLoading(false);
    if (error) return setError(error.message);
    if (data) 
      { 
      console.log('Chat created successfully:');
    }
    setUser_array([]);
  }

  const sendMessage = async () => {
    if (!newMessage.trim() || !currentChat) return;
    if (!username2){
        console.log("Username not found");
        return;
      }
    const { data, error } = await supabase
      .from('Messages')
      .insert({
        id_Chats: currentChat,
        who_sent: user.id,
        message: encrypt(newMessage, 10),
        sender_name: username2
      })
      .select('*');

    if (error) {
      console.error('Error sending message:', error);
    } else {
      setNewMessage('');
      setMessages(prevMessages => [...prevMessages, data[0]]);
    }
  };


    


  const fetchChats = async () => {
      const {data: {user}} = await supabase.auth.getUser()
      if(!user) {
          console.log("No user signed in")
          return
      }
      const {data, error} = await supabase
      .from('Chats')
      .select('*')
      if (error) {
        console.log('Error fetching chats:', error)
      } else {
        setChats(data)
      }
    };

  useEffect(()=> {

    
    const fetchUsers = async () => {
      const {data: {user}} = await supabase.auth.getUser()
        if(!user) {
          console.log("No user signed in")
          return
      }
      const {data, error} = await supabase
      .from('Users')
      .select('*')
      .eq('id_user_checker', user.id)
      
       {/*.eq To identyfikuje obecnego usera i pokazuje tylko jego rzeczy*/}
      if (error) {
        console.log('Error fetching users:', error)
      } else {
        setUsername2(data[0].Username)
        setUsers(data)
      }
      fetchChats();
    }
    fetchUsers();


  const fetchFriend_requests = async () => {
      const {data: {user}} = await supabase.auth.getUser()
        if(!user) {
          console.log("No user signed in")
          return
      }
      const {data, error} = await supabase
      .from('Friend_requests')
      .select('*')
      .eq('id_user_checker', user.id)
      
      if (error) {
        console.log('Error fetching friend requests:', error)
      } else {
        setFriend_request(data)
      }
    }
    fetchFriend_requests();


    const init = async ()=> {
      const {data: {session}} = await supabase.auth.getSession();
      setUser(session?.user ?? null);
    };
    init();

    const {data: {subscription}} =
      supabase.auth.onAuthStateChange((_event, session) => {
        setUser(session?.user ?? null);
      });
      return () => subscription.unsubscribe();

    
  }, []);
  return (
    <>
      {zakladki[zakladka]({zmiania_zakladki})}
    </>
  );

}

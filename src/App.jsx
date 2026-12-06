import { useEffect, useState } from 'react'
import './index.css'
import { supabase } from './lib/supabaseClient.js'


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
              <section style={{ display: 'flex', width: '90%', marginLeft: 'auto', marginRight: 'auto'}}>
                <section className='stworzenie_chatu'>
                    <h2>STWÓRZ CZAT</h2>
                    <input type='text'></input>
                    <button>DODAJ</button>
                    <button>STWÓRZ</button>
                    <section className='stworzenie_chatu_2'>
                      <p>Osoby dod.: </p>
                    </section>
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
                  {/* Tu kanaly*/}s
                </section>
              </section>
                <section className='glowne_okno'>
                  <section className='rozmowa1'>
                    <section className='wiadomosc1'>
                      <h3>Jajek1</h3>
                      <p>Wiadomosc1</p>
                    </section>
                    <section className='wiadomosc2'>
                      <h3>Jajek2</h3>
                      <p>Wiadomosc2</p>
                    </section>
                  </section>
                  <section className='rozmowa2'>
                    <input type='text'></input>
                    <button>WYŚLIJ</button>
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

{/*Brochacho można typ array do tabelki w bazie danych O_O*/}
}

import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import '../styles/Letters.css';
import '../styles/Category.css';

function Letters() {
  const navigate = useNavigate();
  const [openedLetters, setOpenedLetters] = useState({});

  const letters = [
    {
      id: 1,
      title: 'Open When You\'re Feeling Lonely',
      message: 'Dont feel that way shona i am just a call away i promise to be there by your side forever till the time i am alive and EVEN AFTER I DIE you\'ll never me alone (bhoot ban ke bhi ghumungi aas pass 😂❤️) I love you more shona'
    },
    {
      id: 2,
      title: 'Open When You\'re Missing Me',
      message: 'Aww babyy i miss you more jaan more and more and moreeee its okay milenge jald hi dont be sad ❤️i love you more'
    },
    {
      id: 3,
      title: 'Open When You\'re having a bad day',
      message: 'Shonaa its okayyy tum Boht strong ho and i trust you soo muchh i love you jaanu💌❤️'
    },
    {
      id: 4,
      title: 'Open When You\'re feeling stressed',
      message: 'Take a deep breath. I love you more jaanu CALL ME ASAP i hope i will make you feel better ❤️‍🩹'
    },
    {
      id: 5,
      title: 'Open When You\'re celebrating a win',
      message: 'Yeyeyeyeyey😚🥳 i am Sooo proud of you baache I Knew tum kar loge sooo happyy for you gifts are on the way❤️❤️'
    },
    {
      id: 6,
      title: 'Open When You\'re thinking of me',
      message: 'Ohooooooooo if you are opening this message YOU HAVE TO SEND ME 💌this emoji and SEEEEE WHAT YOU GETT😭❤️'
    },
    {
      id: 7,
      title: 'Open When You\'re feeling loved up',
      message: 'Let me explain this iska matlb you are feeling most loved and ofcc meri hi vaja se kar rahe hoge hainaaa so let me tell You misterr I LOVE YOU THE MOST IN THE UNIVERSE AND EVER ❤️♾️'
    },
    {
      id: 8,
      title: 'Open When You\'re needing a hug',
      message: 'Aww baby🥺 i wishh we were in the same cityy i would have definitely given you the most tightest hug ever but for now you can just imagine me hugging you i miss you i love you more ❤️💌'
    },
    {
      id: 9,
      title: 'Open When You\'re watching our favorite show',
      message: 'ITS BECAUSE OF ME YOU ARE ENJOYING THANKS BOLO AND SEND protein cookies asap 😂❤️'
    },
    {
      id: 10,
      title: 'Open When You\'re listening to our song',
      message: 'Isnt this the best song in the world huhh every lyric reminds me of you babyy😭❤️ i love you so muchh'
    },
    {
      id: 11,
      title: 'Open When You\'re feeling romantic',
      message: 'AHANN kab feel nhi hota hai tujhe ye sabb gadhedoo. better if this feeling is for me 😒VARNAAAAA'
    },
    {
      id: 12,
      title: 'Open When You\'re remembering a special moment',
      message: 'The best moment ❤️ yeah i miss those days too baby i love you more and happy that we keep revisiting our special moments in thoughts 🥹❤️'
    },
    {
      id: 13,
      title: 'Open When You just need a reminder that I love you',
      message: 'How can you even think that i do not love you haan?! Thapadd you want?! I love you jaan forever and more and always and ever and you Must know this coz ofc why wouldn\'t i love you . you are such a cutie pie chota sa baachaaa 😭😭😭 khaaa jaungi cutie hai tu ekdam chup ab CALL ME NOWW!!!!!!!!'
    },
    {
      id: 14,
      title: 'Open When You\'re thinking about our future',
      message: 'We\'ll definitely be enjoying in our balcony with a cup of sadi hui chai mere haat ki and brownies 🥹❤️😚 aur tumhe uski jhoothi tareef karni hi padegi😒'
    },
    {
      id: 15,
      title: 'Open When You\'re needing motivation',
      message: 'Babyy you can do this i believe you i am with you don\'t worry remember i love you in every way and everyday ❤️❤️'
    },
    {
      id: 16,
      title: 'Open When You can\'t sleep',
      message: 'Why is this so and if it is toh mujhe call kyun nahi kar rahe ho and agar call nahi karna toh ghum aao doston ke sath babyy but mujhe call kar lete toh mujhe bhi Aacha lagta'
    },
    {
      id: 17,
      title: 'Open When You want to smile for no reason',
      message: 'I wisshhhh i could see you smile and agar ye message se tum smile karte ho toh yeasssss dont forget sending me a cutee sa paragraph 😂 i love you jaan and your smile is the best thing in the world i love you more more moreeeeeee💌❤️'
    },
    {
      id: 18,
      title: 'Open When You\'re missing my voice',
      message: 'Awww baby call kar loo itna hai tohh varnaaaa voice notess duniya bhar ke bheje toh hain and i am surprised you miss my voice 😂 thats soo cute thankk youuu baby i love you more ❤️♾️'
    },
    {
      id: 19,
      title: 'Open When You\'re feeling proud of us',
      message: 'I am soo proud of us tooo baby we have come such a long wayy 😭 awww thats soo cutee nazar na lage thu thu thu babyy i love you more and i wishh hum humesha aise hi rahe ❤️💌'
    },
    {
      id: 20,
      title: 'Open When You\'re doubting yourself',
      message: 'WHY IS THIS EVEN OPEND HAAN?! how can you doubt yourself. You are the best thing and the bestt gift and the best boyfriend and the best son and everything best best bestttt and i am always going to be there for you I love you the most ❤️♾️😘'
    },
    {
      id: 21,
      title: 'Open when we have an argument',
      message: 'Please try and understand we are together against the problem and have to find a solution and not you verses me shona I LOVE YOU sachi please dont be rude to me please pyaar se bolke dekho sab theek ho jaegaa just dont be rude please'
    },
    {
      id: 22,
      title: 'Open when you feel unloved',
      message: 'I hope this messages never gets opened coz the day you open this i\'ll cry how come are you feeling unloved jaan I seriously love you very much very very very muchhhhhhh moreee and more and more❤️❤️♾️'
    },
    {
      id: 23,
      title: 'Open when you do not know how to handle me',
      message: 'Umm i thought you might now already but its okay Dont be rude do not just blabber anything be sweet and nice to me please i love you and you must be good to me please dont be rude ❤️'
    },
    {
      id: 24,
      title: 'Open when you feel i am irritating',
      message: 'Umm no words for this one cant help it is what it is and you have to handle me now I AM YOUR PROBLEM 😤'
    }
  ];

  const toggleLetter = (id) => {
    setOpenedLetters(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <div className="category-container">
      <button className="back-button" onClick={() => navigate('/')}>
        ← Back to Home
      </button>
      <h1>💌 Messages</h1>
      <p>Click on any message box to reveal the message inside.</p>
      
      <div className="letters-grid">
        {letters.map((letter) => (
          <div key={letter.id} className="letter-container">
            <div
              className={`envelope ${openedLetters[letter.id] ? 'opened' : ''}`}
              onClick={() => toggleLetter(letter.id)}
            >
              <div className="envelope-flap"></div>
              <div className="envelope-body">
                <div className="heart-seal">❤️</div>
                <div className="letter-title">{letter.title}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Message Popups - rendered outside the grid */}
      {letters.map((letter) => (
        openedLetters[letter.id] && (
          <div 
            key={`popup-${letter.id}`}
            className="message-popup" 
            onClick={() => toggleLetter(letter.id)}
          >
            <div className="popup-content" onClick={(e) => e.stopPropagation()}>
              <button 
                className="close-popup" 
                onClick={() => toggleLetter(letter.id)}
              >
                ✕
              </button>
              <div className="paper-sheet">
                <p className="message-text">{letter.message}</p>
              </div>
            </div>
          </div>
        )
      ))}
    </div>
  );
}

export default Letters;

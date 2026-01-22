import { useNavigate } from 'react-router-dom';
import '../styles/Home.css';

function Home() {
  const navigate = useNavigate();

  const categories = [
    { id: 'gifts', title: 'Gifts', icon: '🎁' },
    { id: 'letters', title: 'Messages', icon: '💌' },
    { id: 'memories', title: 'Memories', icon: '📸' }
  ];

  return (
    <div className="home-container">
      <div className="content-wrapper">
        <h1 className="title">Happy 2nd Birthday to Us!!</h1>
        <p className="description">
         
          24 months of saying i love you more and countless many more to go!!
        </p>

        <div className="boxes-container">
          {categories.map((category) => (
            <div
              key={category.id}
              className="box"
              onClick={() => navigate(`/${category.id}`)}
            >
              <div className="box-icon">{category.icon}</div>
              <h2 className="box-title">{category.title}</h2>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;

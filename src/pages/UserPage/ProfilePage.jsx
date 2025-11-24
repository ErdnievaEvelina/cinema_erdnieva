
import { Card} from 'antd';
import './ProfilePage.css';

const ProfilePage = () => {
  return (
    <div className="profile-page">
      
      {/* Секция "Обо мне" */}
      <Card className="about-card">
        <h1>Обо мне</h1>
        <div className="user-info">
          <div className="info-row">
            <span className="label">имя</span>
            <span className="value">Ксения Цыгулева</span>
          </div>
          <div className="info-row">
            <span className="label">почта</span>
            <span className="value">example@mail.ru</span>
          </div>
          <div className="info-row">
            <span className="label">роль</span>
            <span className="value">критик</span>
          </div>
          <div className="info-row">
            <span className="label">любимые жанры</span>
            <span className="value">драма, боевик, фантастика</span>
          </div>
        </div>
      </Card>

      {/* Секция "Сохраненные фильмы" */}
      <Card className="movies-card">
        <h2>Сохраненные фильмы</h2>
        <div className="movies-grid">
          <div className="movie-card">
            <div className="movie-poster">
              <div className="poster-placeholder">Постер</div>
            </div>
            <div className="movie-info">
              <strong>«Дюна: Часть вторая»</strong>
              <span>2024</span>
            </div>
          </div>
          <div className="movie-card">
            <div className="movie-poster">
              <div className="poster-placeholder">Постер</div>
            </div>
            <div className="movie-info">
              <strong>«Дюна: Часть вторая»</strong>
              <span>2024</span>
            </div>
          </div>
          <div className="movie-card">
            <div className="movie-poster">
              <div className="poster-placeholder">Постер</div>
            </div>
            <div className="movie-info">
              <strong>«Дюна: Часть вторая»</strong>
              <span>2024</span>
            </div>
          </div>
        </div>
      </Card>

    </div>
  );
};

export default ProfilePage;
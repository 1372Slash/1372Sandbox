import profilePic from './assets/profile.png';

function Card(){
    return(
        <div className="card">
            <img src={profilePic} alt="Slash" className="slash"></img>
            <p className="card-username">@1372slash</p>
            <h2 className="card-title">/Slash</h2>
            <p className="card-text"> Trying to learn react and a motion designer.</p>
        </div>
    );
}

export default Card
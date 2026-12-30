import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FestivalNav } from '../home/components/FestivalNav';
import { LitfestTeamSection } from './LitfestTeamSection';

export const DevelopersStandalonePage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="app-container" style={{ width: '100%', minHeight: '100vh', position: 'relative' }}>
      <FestivalNav
        onRegisterClick={() => navigate('/signup')}
        onNavClick={(sec) => {
          if (sec === 'home') navigate('/');
          else if (sec === 'team') navigate('/team');
          else navigate(`/?destination=${sec}`);
        }}
        activeSection="team"
      />
      <LitfestTeamSection initialMode="developers" onAscendClick={() => navigate('/team')} />
    </div>
  );
};

export default DevelopersStandalonePage;

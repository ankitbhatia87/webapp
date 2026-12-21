'use client';

import Image from 'next/image';
import { useProfilePhoto } from '../../hooks/useProfilePhoto';

export default function HeroIdentity() {
  const profilePhoto = useProfilePhoto();

  return (
    <div className="hero-identity">
      <a href="#about" className="hero-identity-avatar" aria-label="About Ankit Bhatia">
        <Image src={profilePhoto} alt="" width={112} height={112} priority />
      </a>
      <div className="hero-identity-text">
        <span className="hero-identity-name display">Ankit Bhatia</span>
        <span className="hero-identity-status mono">
          <span className="hero-identity-dot" aria-hidden="true" />
          Open to Staff &amp; Frontend Architecture roles
        </span>
      </div>
    </div>
  );
}

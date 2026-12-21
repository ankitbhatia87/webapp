'use client';

import { useEffect, useState } from 'react';

const DEFAULT_PROFILE_PHOTO = '/assets/v2/brand/profile-photo.jpg';

// Resolves the profile photo to its Blob URL when available, falling back to
// the local asset route.
export function useProfilePhoto(): string {
  const [profilePhoto, setProfilePhoto] = useState(DEFAULT_PROFILE_PHOTO);

  useEffect(() => {
    fetch('/api/assets')
      .then((response) => response.json())
      .then((assets: { profilePhoto?: string }) => {
        if (assets.profilePhoto) setProfilePhoto(assets.profilePhoto);
      })
      .catch(() => undefined);
  }, []);

  return profilePhoto;
}

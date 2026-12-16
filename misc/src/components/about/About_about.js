'use client';

// components/AboutUs.js or pages/about-us.js

import React, { useState, useEffect } from 'react';
import { getTeamMembers, resolveMediaUrl } from '@/lib/api';

import AboutSection from '@/components/home/Aboutus';

import MeetOurFounders from '@/components/about/MeetOurFounders';

const AboutUs = ({ initialTeam }) => {
  const [team, setTeam] = useState(Array.isArray(initialTeam) ? initialTeam : []);

  useEffect(() => {
    if (Array.isArray(initialTeam) && initialTeam.length > 0) {
      return;
    }
    let isMounted = true;
    getTeamMembers(true).then((data) => {
      if (isMounted && data && Array.isArray(data)) {
        setTeam(data);
      }
    }).catch(() => {});
    return () => { isMounted = false; };
  }, [initialTeam]);

  return (
    <>
      <AboutSection
        tag="ABOUT US"
        title="ABOUT MiscArchive"
        highlightWord="MiscArchive"
        paragraphs={[
          `Our mission is to serve as the leading digital marketing, branding, web development, and media partner in Thiruvananthapuram (Trivandrum), Kerala—driven by a dedicated team of strategists, engineers, and creatives.`,
          `At MiscArchive, we deliver measurable growth across SEO, Answer Engine Optimization (AEO), Google Ads, social media management, custom software development, and audio production. Based in Kundamonbhagam, Peyad, Thiruvananthapuram, we partner with ambitious businesses across Kerala, India, and worldwide with transparent reporting and end-to-end execution.`,
        ]}
        showButton={false}
      />

      <MeetOurFounders team={team} />
    </>
  );
};

export default AboutUs;

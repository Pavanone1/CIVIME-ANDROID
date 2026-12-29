import React from 'react';
import { StyleSheet } from 'react-native';
import Svg, { Line, Rect, Path, Circle } from 'react-native-svg';

export default function RoleHeroArtwork({ role }) {
  if (role === 'engineer') {
    // Subtle architectural & bridge blueprint linework on deep forest green
    return (
      <Svg
        style={StyleSheet.absoluteFill}
        viewBox="0 0 400 280"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Fine drafting grid */}
        <Line x1="0" y1="68" x2="400" y2="68" stroke="#FFFFFF" strokeOpacity="0.06" strokeWidth="1" />
        <Line x1="0" y1="138" x2="400" y2="138" stroke="#FFFFFF" strokeOpacity="0.06" strokeWidth="1" />
        <Line x1="0" y1="208" x2="400" y2="208" stroke="#FFFFFF" strokeOpacity="0.06" strokeWidth="1" />
        <Line x1="76" y1="0" x2="76" y2="280" stroke="#FFFFFF" strokeOpacity="0.05" strokeWidth="1" />
        <Line x1="324" y1="0" x2="324" y2="280" stroke="#FFFFFF" strokeOpacity="0.05" strokeWidth="1" />

        {/* Left structural column & beam blueprint */}
        <Rect x="22" y="64" width="44" height="190" stroke="#D1E7DC" strokeOpacity="0.16" strokeWidth="1.1" fill="none" />
        <Line x1="22" y1="102" x2="66" y2="102" stroke="#D1E7DC" strokeOpacity="0.16" strokeWidth="1" />
        <Line x1="22" y1="142" x2="66" y2="142" stroke="#D1E7DC" strokeOpacity="0.16" strokeWidth="1" />
        <Line x1="22" y1="182" x2="66" y2="182" stroke="#D1E7DC" strokeOpacity="0.16" strokeWidth="1" />
        <Line x1="22" y1="102" x2="66" y2="142" stroke="#D1E7DC" strokeOpacity="0.1" strokeWidth="1" />
        <Line x1="66" y1="142" x2="22" y2="182" stroke="#D1E7DC" strokeOpacity="0.1" strokeWidth="1" />
        <Line x1="6" y1="114" x2="106" y2="114" stroke="#D1E7DC" strokeOpacity="0.18" strokeWidth="1.2" />

        {/* Right suspension / arch bridge sketch */}
        <Path
          d="M 272 178 Q 344 92 414 178"
          stroke="#D1E7DC"
          strokeOpacity="0.2"
          strokeWidth="1.3"
          fill="none"
        />
        <Path
          d="M 272 188 Q 344 106 414 188"
          stroke="#D1E7DC"
          strokeOpacity="0.12"
          strokeWidth="1"
          fill="none"
        />
        <Line x1="258" y1="178" x2="400" y2="178" stroke="#D1E7DC" strokeOpacity="0.2" strokeWidth="1.3" />
        <Line x1="302" y1="150" x2="302" y2="178" stroke="#D1E7DC" strokeOpacity="0.14" strokeWidth="1" />
        <Line x1="326" y1="134" x2="326" y2="178" stroke="#D1E7DC" strokeOpacity="0.14" strokeWidth="1" />
        <Line x1="348" y1="131" x2="348" y2="178" stroke="#D1E7DC" strokeOpacity="0.14" strokeWidth="1" />
        <Line x1="370" y1="139" x2="370" y2="178" stroke="#D1E7DC" strokeOpacity="0.14" strokeWidth="1" />

        {/* Subtle circular drafting mark */}
        <Circle cx="344" cy="96" r="24" stroke="#D1E7DC" strokeOpacity="0.09" strokeWidth="1" fill="none" />
      </Svg>
    );
  }

  // Ultra-clean pure white studio backdrop with subtle terracotta accents
  // so customer-bg.png (#FFFFFF) blends seamlessly with zero box edges.
  return (
    <Svg
      style={StyleSheet.absoluteFill}
      viewBox="0 0 400 280"
      preserveAspectRatio="xMidYMid slice"
    >
      {/* Subtle architectural corner marks echoing brand craft */}
      <Line x1="0" y1="108" x2="34" y2="108" stroke="#C24D0A" strokeOpacity="0.10" strokeWidth="1" />
      <Line x1="366" y1="108" x2="400" y2="108" stroke="#C24D0A" strokeOpacity="0.10" strokeWidth="1" />
      <Circle cx="36" cy="84" r="3" fill="#C24D0A" fillOpacity="0.14" />
      <Circle cx="358" cy="76" r="22" stroke="#C24D0A" strokeOpacity="0.07" strokeWidth="1" fill="none" />
      <Circle cx="18" cy="212" r="24" fill="#FAF2EA" fillOpacity="0.9" />
      <Circle cx="386" cy="216" r="18" fill="#FAF2EA" fillOpacity="0.9" />
    </Svg>
  );
}

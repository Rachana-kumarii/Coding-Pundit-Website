import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { TextPlugin } from 'gsap/TextPlugin';

gsap.registerPlugin(useGSAP, ScrambleTextPlugin, ScrollTrigger, SplitText, TextPlugin);

export { gsap, ScrollTrigger, SplitText, useGSAP };

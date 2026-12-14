// Recursos de animação do Motion carregados à parte (chunk próprio), depois da
// primeira renderização. `domAnimation` cobre animate/variants/whileInView/hover/tap;
// o site não usa layout animations nem drag, que exigiriam o `domMax`, mais pesado.
import { domAnimation } from "motion/react";

export default domAnimation;

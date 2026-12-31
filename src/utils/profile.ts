import config from '../../config.json';
import type { Lang } from './i18n';

interface Profile {
  intro: string;
  summary: string;
  experience: string;
  education: string;
}

export const profile: Record<Lang, Profile> = {
  en: {
    intro: `Hi, I am ${config.name}.
Midlevel Software Engineer @ QNB Sigorta based in Istanbul, Türkiye.`,
    summary: `Accomplished Software Engineering graduate from Üsküdar University with a minor in
Computer Engineering. A dedicated and passionate developer, consistently striving for
excellence in software development with a strong track record of successfully
executing diverse projects.`,
    experience: `- QNB Sigorta (April 2022 - Present)
  * Midlevel Software Engineer
  * Junior Software Engineer
  * Software Development Intern`,
    education: `- Üsküdar Üniversitesi (Sep 2018 - Jun 2023)
  * Bachelor's degree, Software Engineering
  * Minor, Computer Engineering`,
  },
  tr: {
    intro: `Merhaba, ben ${config.name}.
İstanbul'da, QNB Sigorta'da Midlevel Software Engineer olarak çalışıyorum.`,
    summary: `Üsküdar Üniversitesi Yazılım Mühendisliği mezunuyum, Bilgisayar Mühendisliği
yandalı yaptım. İşine bağlı ve tutkulu bir geliştiriciyim. Yazılımda hep daha
iyisini hedefliyorum ve farklı türde birçok projeyi başarıyla tamamladım.`,
    experience: `- QNB Sigorta (Nisan 2022 - Devam ediyor)
  * Midlevel Software Engineer
  * Junior Software Engineer
  * Software Development Intern`,
    education: `- Üsküdar Üniversitesi (Eylül 2018 - Haziran 2023)
  * Lisans, Yazılım Mühendisliği
  * Yandal, Bilgisayar Mühendisliği`,
  },
};

export const links = {
  email: `mailto:${config.email}`,
  github: `https://github.com/${config.social.github}`,
  linkedin: `https://www.linkedin.com/in/${config.social.linkedin}`,
};

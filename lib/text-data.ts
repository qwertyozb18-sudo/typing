export const textData = {
  english: [
    "The quick brown fox jumps over the lazy dog while the sun shines brightly in the sky above the green meadows and distant mountains.",
    "Technology advances rapidly, changing how we live, work, and communicate with each other across the globe every single day.",
    "Learning a new language opens doors to different cultures, perspectives, and opportunities in both personal and professional life.",
    "The best way to improve typing speed is through consistent practice and maintaining focus on accuracy rather than pure speed.",
    "Nature provides us with endless beauty and inspiration, from towering mountains to vast oceans and ancient forests.",
    "Reading books expands our knowledge, improves our vocabulary, and allows us to explore worlds beyond our own imagination.",
    "Success comes to those who work hard, stay determined, and never give up on their dreams despite facing challenges.",
    "Digital transformation has revolutionized industries and created new opportunities for businesses to innovate and grow.",
    "Exercise regularly, eat healthy foods, sleep well, and manage stress to maintain a balanced and fulfilling life.",
    "The internet connects billions of people worldwide, enabling instant communication and access to unlimited information and resources.",
  ],
  russian: [
    "Быстрая коричневая лиса прыгает через ленивую собаку в солнечный день в красивом зеленом лесу.",
    "Технология меняет нашу жизнь каждый день, создавая новые возможности и вызовы для будущего человечества.",
    "Изучение иностранного языка является важным навыком в современном мире для карьеры и личного развития.",
    "Чтение книг расширяет наши знания, улучшает словарный запас и развивает воображение и мышление.",
    "Природа дарует нам красоту и вдохновение через горы, реки, леса и необъятный звездный небосвод.",
    "Успех приходит к тем, кто трудолюбив, настойчив и не сдается перед трудностями и препятствиями.",
    "Здоровье является самым ценным богатством, которое мы должны беречь через спорт и правильный образ жизни.",
    "Образование открывает двери к знаниям, помогает развивать критическое мышление и достигать поставленные цели.",
    "Интернет соединяет людей по всему миру, позволяя им обмениваться идеями, информацией и опытом.",
    "Творчество и инновация являются ключами к решению современных проблем и созданию лучшего будущего.",
  ],
  uzbek: [
    "Tezkor jigarrang tulki dangasa it ustidan sakragi sho'l kunning o'simlik to'kkasida.",
    "Texnologiya bizning hayotimizni har kuni o'zgartirib, yangi imkoniyatlar va muammolar yaratib.",
    "Chet tilni o'rganish zamonaviy dunyoda muhim ko'nski va kariyera taraqqiyoti uchun zarurdir.",
    "Kitob o'qish bilim ko'payadi, so'z boyligi oshadi va tasavvur rivojlanadi hamda fikrlash yaxshilanadi.",
    "Tabiat bizga go'zallik va ilhom beradi tog'lar, daryolar, o'rmonlar va cheksiz yuqori osmondagi yulduzlar orqali.",
    "Muvaffaqiyat mehnatkeshan, qat'iyat bilan va muammo oldida va'dadan qaytmagan odamlarga keladi.",
    "Sog'lik eng qimmatli boylik bo'lib, uni sport va to'g'ri turmush tarzida saqlash kerak.",
    "Ta'lim bilim eshigini ochadi, tanqidiy fikrlash rivojlantirishga va maqsadlarga erishishga yordam beradi.",
    "Internet butun dunyo xalqini birlashtiradi, ularning fikr, ma'lumot va tajribalarini almashtirish imkonini beradi.",
    "Ijodkorlik va yangiliklar zamonaviy muammolarni hal etishning va yaxshi kelajak yaratishning kalitleridir.",
  ],
};

export function getRandomText(language: 'english' | 'russian' | 'uzbek'): string {
  const texts = textData[language];
  return texts[Math.floor(Math.random() * texts.length)];
}

export function calculateMetrics(
  totalChars: number,
  correctChars: number,
  elapsedSeconds: number
) {
  const accuracy = totalChars === 0 ? 0 : (correctChars / totalChars) * 100;
  const minutes = elapsedSeconds / 60;
  const wpm = minutes === 0 ? 0 : Math.round(totalChars / 5 / minutes);

  return {
    wpm: Math.max(0, wpm),
    accuracy: Math.min(100, Math.round(accuracy * 100) / 100),
    totalChars,
    correctChars,
    elapsedSeconds,
  };
}

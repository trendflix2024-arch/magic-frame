export const designPrice = 4900;
export const premiumPrice = 12900;
export const designs = [
    ['letter','사진 편지','오늘도 네 편이야','같이 걸어온 모든 날이 참 좋았어.\n앞으로도 나란히 걷자.'],
    ['film','90년대 필름','그해 여름','1998. 08. 21'],
    ['cinema','영화 포스터','우리라는 영화','너와 나, 그 첫 번째 장면'],
    ['memory','반려동물 추모','보고 싶은 보리에게','함께 걸어줘서 고마워.'],
    ['thanks','부모님 감사장','감사장','늘 아낌없는 사랑을 주신 엄마 아빠께\n이 마음을 전합니다.'],
    ['proposal','프러포즈','나와 결혼해 줄래?','우리의 모든 내일을 함께해 줘.'],
    ['instant','즉석사진','오늘의 우리','마주 보고 웃었던 오후'],
    ['grad','졸업 기념','졸업을 축하해','네가 걸어갈 길을 응원해.'],
    ['verse','새해 말씀','항상 기뻐하라','데살로니가전서 5:16'],
    ['cover','잡지 표지','OUR DAYS','특별한 어느 하루'],
] as const;
export type DesignId = typeof designs[number][0];

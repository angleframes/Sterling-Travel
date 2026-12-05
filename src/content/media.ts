/**
 * All photography in one place. Current images are free-to-use Unsplash photos
 * (https://unsplash.com/license) chosen as stand-ins.
 *
 * To use your own photo: put it in /public/images and replace the value, e.g.
 *   georgia: "/images/georgia.jpg",
 * If no remote images remain, also remove remotePatterns from next.config.ts.
 */
const u = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1800&q=80`;

export const media = {
  // Site-wide
  heroDubai: u("1512453979798-5ea266f8880c"),
  burjAlArab: u("1518684079-3c830dcef090"),
  marinaBoat: u("1768463852019-4881a17a1c0e"),
  plane: u("1436491865332-7a61a109cc05"),
  clouds: u("1513002749550-c59d786b8e6c"),
  coupleMap: u("1758613171252-4a3801cffd45"),
  passport: u("1553697388-94e804e2f0f6"),
  passportStamps: u("1581553673739-c4906b5d0de8"),
  cameraPassport: u("1578894381163-e72c17f2d45f"),
  laptop: u("1491975474562-1f4e30bc9468"),
  suitcase: u("1581364101929-bd09d423e738"),

  // Destinations
  georgia: u("1603350576276-24747f7bbf40"),
  georgia2: u("1597395529362-361ba4b8ec24"),
  azerbaijan: u("1596306499300-0b7b1689b9f6"),
  azerbaijan2: u("1596306499398-8d88944a5ec4"),
  turkey: u("1699519324068-8cade0601b53"),
  turkey2: u("1695415683093-ae5f213ea898"),
  thailand: u("1534008897995-27a23e859048"),
  thailand2: u("1552465011-b4e21bf6e79a"),
  switzerland: u("1527668752968-14dc70a27c95"),
  switzerland2: u("1521292270410-a8c4d716d518"),
  japan: u("1526481280693-3bfa7568e0f3"),
  japan2: u("1545569341-9eb8b30979d9"),
  singapore: u("1525625293386-3f8f99389edd"),
  singapore2: u("1496939376851-89342e90adcd"),
  bali: u("1537996194471-e657df975ab4"),
  bali2: u("1604999333679-b86d54738315"),
  vietnam: u("1643029891412-92f9a81a8c16"),
  vietnam2: u("1641563634844-bcda72f71221"),
  nepal: u("1544735716-392fe2489ffa"),
  nepal2: u("1518002054494-3a6f94352e9d"),
  malaysia: u("1596422846543-75c6fc197f07"),
  malaysia2: u("1574218732130-6b19257fd9db"),
  italy: u("1523906834658-6e24ef2386f9"),
  italy2: u("1514890547357-a9ee288728e0"),
  egypt: u("1568322445389-f64ac2515020"),
  egypt2: u("1503177119275-0aa32b3a9368"),
  maldives: u("1573843981267-be1999ff37cd"),
  maldives2: u("1578922746465-3a80a228f223"),
  usa: u("1496588152823-86ff7695e68f"),
  usa2: u("1541336032412-2048a678540d"),
  australia: u("1506973035872-a4ec16b8e8d9"),
  australia2: u("1624138784614-87fd1b6528f8"),
  paris: u("1511739001486-6bfe10ce785f"),
  london: u("1486299267070-83823f5448dd"),
  toronto: u("1517935706615-2717063c2225"),
  helsinki: u("1538332576228-eb5b4c4de6f5"),

  // India
  kerala: u("1593693411515-c20261bcad6e"),
  kerala2: u("1602216056096-3b40cc0c9944"),
  kashmir: u("1595815771614-ade9d652a65d"),
  kashmir2: u("1598091383021-15ddea10925d"),
  ladakh: u("1581793745862-99fde7fa73d2"),
  rajasthan: u("1477587458883-47145ed94245"),
  rajasthan2: u("1599661046289-e31897846e41"),
  andaman: u("1586500036706-41963de24d8b"),
  himachal: u("1609920658906-8223bd289001"),
  uttarakhand: u("1626621341517-bbf3d9990a23"),

  // Activities
  safariSuv: u("1506645728556-ac574e628eca"),
  safariDune: u("1624062999726-083e5268525d"),
  camels: u("1549944850-84e00be4203b"),
  safariConvoy: u("1576159470850-494c8b17aca0"),
  marina: u("1722502831583-b4e93ecc6027"),
  skydive: u("1659221876406-31a3746f41b9"),
  mosque: u("1590075865003-e48277faa558"),
  musandam: u("1615399144021-822ba908c6f3"),
  balloon: u("1750008415039-65c10dcbb4a5"),
  dining: u("1414235077428-338989a2e8c0"),

  // Cruise
  cruiseSunset: u("1554254648-2d58a1bc3fd5"),
  cruise: u("1511316695145-4992006ffddb"),
  cruiseDay: u("1599640842225-85d111c60e6b"),
  cruiseSea: u("1580541631950-7282082b53ce"),

  // Umrah
  kaaba: u("1693590614566-1d3ea9ef32f7"),
  kaaba2: u("1720549973451-018d3623b55a"),
  madinah: u("1724191078796-8a997b989f43"),
  madinah2: u("1572358899655-f63ece97bfa5"),
};

export type MediaKey = keyof typeof media;

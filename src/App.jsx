import { useEffect, useState } from "react";
import { FaStar } from "react-icons/fa";
import { BsSnow2 } from "react-icons/bs";
import ps5 from "./assets/ps5.webp";
import elf from "./assets/elf.png";
import elfArm from "./assets/elfArm.png";
import frontBox from "./assets/frontBox.png";
import box from "./assets/box.png";
import christStory from "./assets/christ.json";
import Card from "./components/Card";
import "./App.css";
import { MdCake } from "react-icons/md";
import { FaSleigh } from "react-icons/fa";
import { MdTouchApp } from "react-icons/md";
import { GiFlatHammer } from "react-icons/gi";
import { GiSandsOfTime } from "react-icons/gi";





const toys = [
  "https://freepngimg.com/thumb/toy/123573-plush-free-transparent-image-hq.png",
  "https://freepngimg.com/thumb/toy/123503-pic-plush-png-file-hd-thumb.webp",
  "https://freepngimg.com/thumb/toy/123555-images-plush-free-transparent-image-hd-thumb.webp",
  "https://freepngimg.com/thumb/toy/123516-picture-plush-free-download-png-hq.png",
  "https://freepngimg.com/thumb/toy/123528-plush-free-hd-image.png",
  "https://freepngimg.com/thumb/toy/123533-picture-plush-hd-image-free.png",
  "https://freepngimg.com/thumb/wolverine/85814-toy-lego-wolverine-heroes-super-avengers-marvel.png",
  "https://freepngimg.com/thumb/toy_story/109055-story-toy-character-free-photo.png",
  "https://freepngimg.com/thumb/one_piece/23435-2-one-piece-zoro-transparent-background.png",
  ps5,
];

function App() {
  const [isOn, setIsOn] = useState(true);
  const [color, setColor] = useState("gold");
  const [bright, setBright] = useState(30);
  const [isSnow, setIsSnow] = useState(false);

  const snowflake = Array(100).fill(<BsSnow2 style={{ color: "white" }} />);

  const [sectionOneVisibile, setSectionOneVisibile] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setSectionOneVisibile(true);
      setHammer(1);
    }, 4400);
  }, []);

  const [currentToy, setCurrentToy] = useState(toys[0]);
  const [hammer, setHammer] = useState(0);



  return (
    <>
      <main className={`bg-[#001812] w-full h-screen relative scroll-smooth ${sectionOneVisibile ? "overflow-auto" : "overflow-hidden"}`}>
        <div className="ball w-10 h-10 rounded-full bg-[radial-gradient(ellipse_at_70%_30%,#fd6a6a_0%,#aa0000_55%,#4a0000_100%)] shadow-[inset_4px_-4px_8px_rgba(0,0,0,0.7),inset_-2px_2px_4px_rgba(255,255,255,0.45),-4px_4px_6px_rgba(0,0,0,0.4)] z-100"></div>

        <div className="fixed bg-[#001812] h-screen w-full">
          {Array(30)
            .fill(<>✦</>)
            .map((each) => (
              <span
                className="absolute opacity-20 animate-pulse text-[#d4af37]"
                style={{
                  top: `${Math.random() * 100}vh`,
                  left: `${Math.random() * 100}vw`,
                  fontSize: `${Math.random() * 10 + 10}px`,
                }}
              >
                {each}
              </span>
            ))}
        </div>

        <div className="fixed left-[-20vw] inset-y-0 right-[-20vw] pointer-events-none overflow-hidden z-100">
          {snowflake?.map((snow, index) => (
            <span
              key={index}
              className={`absolute -top-4 ${isSnow ? "snowflake" : ""}`}
              style={{
                left: `${index}%`,
                animationDelay: `${Math.random() * 10}s`,
                animationDuration: `${Math.random() * 10 + 5}s`,
                fontSize: Math.floor(Math.random() * 7) + 4,
                transform: `translateX(${Math.random() * 40 - 20}vh) rotate(${(Math.random() * 360)+30}deg)`,
              }}
            >
              {snow}
            </span>
          ))}
        </div>

        <div className={`${sectionOneVisibile ? "block" : "hidden"}`}>
          <header className="fixed z-100 top-0 left-0 right-0 px-4 md:px-8 py-3">
            <nav className="max-w-7xl mx-auto flex items-center justify-between px-5 py-3 bg-[#001812]/90 backdrop-blur-xl border border-[#d4af37]/40 rounded-xl shadow-[0_5px_25px_#0008,inset_0_1px_5px_#d4af3715]">
              <a
                href="#Home"
                className="font-['Clicker_Script',cursive] text-3xl md:text-4xl text-[#dfb11b] drop-shadow-[0_0_8px_#d4af3740] flex w-fit items-center gap-1 sm:gap-3"
              >
                <span className="hidden md:block">The Northen Star</span><span className=" md:hidden">NS</span> <span className="text-[#c80000] text-lg md:text-2xl">✦</span>
              </a>

              <div className="flex items-center gap-7 text-sm tracking-widest text-white/80 font-['Comic_Relief',system-ui] mx-2">
                <a
                  href="#birth"
                  className="hover:text-[#dfb11b] transition-colors"
                >
                  <span className="hidden lg:block">Birth</span>  <span className="lg:hidden text-[1.3rem]"><MdCake /></span>
                </a>
                <a
                  href="#santa"
                  className="hover:text-[#dfb11b] transition-colors"
                >
                  <span className="hidden lg:block">Santa</span>  <span className="lg:hidden text-[1.3rem]"><FaSleigh /></span>
                </a>
                <a
                  href="#explore"
                  className="hover:text-[#dfb11b] transition-colors"
                >
                    <span className="hidden lg:block">Explore</span>  <span className="lg:hidden text-[1.3rem]"><MdTouchApp /></span>
                </a>
                <a
                  href="#craft"
                  className="hover:text-[#dfb11b] transition-colors"
                >
                   <span className="hidden lg:block">Craft</span>  <span className="lg:hidden text-[1.3rem]"><GiFlatHammer /></span>
                </a>
                <a
                  href="#history"
                  className="hover:text-[#dfb11b] transition-colors"
                >
                  <span className="hidden lg:block">History</span>  <span className="lg:hidden text-[1.3rem]"><GiSandsOfTime /></span>
                </a>
              </div>

              <button
                className={`relative flex items-center justify-center gap-2 bg-linear-to-b ${isSnow ? "from-[#00a334] to-[#002703]" : "from-[#ff0000] to-[#500000]"} text-white text-xs w-30 md:w-40 py-2 rounded-full tracking-widest cursor-pointer font-['Comic_Relief',system-ui] shadow-[0_4px_10px_#0007,inset_1px_2px_4px_#fff7] overflow-hidden border border-[#d4af37]/60 transition-transform duration-300 hover:scale-105`}
                onClick={() => setIsSnow(!isSnow)}
              >
                {Array(70)
                  .fill(
                    <span className="text-shadow-[0_0_3px_gold]">&#9733;</span>,
                  )
                  ?.map((each, index) => (
                    <span
                      key={index}
                      className="animate-wiggle-float absolute pointer-events-none"
                      style={{
                        fontSize: Math.floor(Math.random() * 3) + 1,
                        top: Math.random() * 50,
                        left: Math.random() * 150,
                        animationDuration: `${Math.random() * 10 + 5}s`,
                      }}
                    >
                      {each}
                    </span>
                  ))}

                <BsSnow2
                  className={`relative z-10 ${isSnow ? "animate-spin" : ""}`}
                />
                <span className="relative z-10">
                  <span className="hidden md:inline">Snow</span> {isSnow ? "On" : "Off"}
                </span>
              </button>
            </nav>
          </header>

          <section
            id="Home"
            className="relative min-h-[70vh] md:min-h-screen w-full items-center flex justify-center overflow-hidden z-0 animate__animated animate__fadeInUpBig animate__faster"
          >

            <div className="absolute top-[15%] left-[15%] w-2 h-2 rounded-full bg-[#ffe9a3] shadow-[0_0_12px_5px_rgba(255,215,100,0.4)] animate-pulse" />
            <div className="absolute top-[25%] right-[18%] w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_12px_4px_rgba(255,255,255,0.3)] animate-pulse" />
            <div className="absolute bottom-[20%] left-[20%] w-1.5 h-1.5 rounded-full bg-[#d4af37] shadow-[0_0_12px_4px_rgba(212,175,55,0.4)] animate-pulse" />
            <div className="absolute bottom-[25%] right-[15%] w-2 h-2 rounded-full bg-white/80 shadow-[0_0_12px_4px_rgba(255,255,255,0.3)] animate-pulse" />

            <img
              className="absolute h-30 top-0 right-0 drop-shadow-[0_0_5px_gold]"
              src="https://freepngimg.com/thumb/christmas/124192-picture-christmas-ornaments-hanging-png-image-high-quality.png"
              alt="decRight"
            />

            <img
              className="absolute drop-shadow-[0_0_5px_gold] h-30 top-0 left-0"
              src="https://freepngimg.com/thumb/christmas/124192-picture-christmas-ornaments-hanging-png-image-high-quality.png"
              alt="decLeft"
            />

            <div className="absolute animate__animated animate__fadeInLeftBig top-1/2 left-0 w-[20vw] h-0.5 bg-[#d4af37]/80 shadow-[0_0_12px_rgba(212,175,55,0.5)]" />

            <div className="absolute top-1/2 right-0 w-[20vw] h-0.5 bg-[#d4af37]/80 shadow-[0_0_12px_rgba(212,175,55,0.5)] animate__animated animate__fadeInRightBig" />

            <article className="w-100 min-h-70 min-w-0 rounded-2xl border border-[#d6b91e]/50 bg-linear-to-br from-[#170000] to-[#c80000] relative text-center p-3 flex flex-col items-center justify-center gap-9 text-white shadow-[0_10px_8px_#0007,0_0_35px_rgba(212,175,55,0.12)]">
              <div className="absolute inset-2 rounded-xl border border-[#f5d76e]/20 pointer-events-none" />

              <img
                className="absolute bottom-0 right-0 w-16"
                src="https://freepngimg.com/thumb/reindeer/26374-6-reindeer-clipart.png"
                alt="raindeer"
              />

              <img
                className="absolute leafWaveRight top-1/2 -translate-y-1/2 right-0 translate-x-1/2 -z-1 h-70"
                style={{ transformOrigin: "bottom left" }}
                src="https://media-public.canva.com/m9dI0/MAFF4bm9dI0/1/s.png"
                alt="leaf"
              />

              <img
                className="absolute leafWaveLeft top-1/2 -translate-y-1/2 left-0 translate-x-1/2 -z-1 h-70 -scale-x-100"
                style={{ transformOrigin: "bottom left" }}
                src="https://media-public.canva.com/m9dI0/MAFF4bm9dI0/1/s.png"
                alt="leaf"
              />

              <img
                className="absolute h-20 top-2 -right-2 translate-x-1/4 -translate-y-1/2 -scale-x-100"
                src="https://freepngimg.com/thumb/santa_claus/12-2-christmas-hat-png-image.png"
                alt="hat"
              />

              <img
                className="absolute h-20 bottom-2 left-2 -scale-x-100 drop-shadow-[0_0_4px_#000]"
                src="https://freepngimg.com/thumb/santa_claus/8-2-santa-claus-free-download-png.png"
                alt=""
              />

              <h1 className="font-['Clicker_Script',cursive] text-[4rem] leading-12 font-bold drop-shadow-[0_3px_8px_rgba(255,215,100,0.3)]">
                Merry <br /> Christmas
              </h1>

              <a
                href="#birth"
                className="bg-linear-to-b from-[#002404] to-[#008f17] text-[1.5rem] px-8 py-1 rounded-full tracking-widest cursor-pointer font-['Comic_Relief',system-ui] shadow-[0_10px_10px_#0007,inset_1px_1px_4px_#fff6,0_0_15px_rgba(0,255,50,0.12)] relative overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_10px_15px_#0009,inset_1px_1px_4px_#fff6,0_0_22px_rgba(0,255,50,0.3)] active:scale-95"
              >
                {Array(70)
                  .fill(
                    <span className="text-shadow-[0_0_3px_gold]">&#9733;</span>,
                  )
                  ?.map((each, index) => (
                    <span
                      key={index}
                      className="animate-wiggle-float absolute pointer-events-none"
                      style={{
                        fontSize: Math.floor(Math.random() * 3) + 1,
                        top: Math.random() * 50,
                        left: Math.random() * 150,
                        animationDuration: `${Math.random() * 10 + 5}s`,
                      }}
                    >
                      {each}
                    </span>
                  ))}
                <span className="relative z-10">Scroll</span>
              </a>

              <span className="absolute -bottom-1/4 left-1/2 -translate-x-1/2 animate-bounce">
                <svg
                  width="24"
                  height="71"
                  viewBox="0 0 24 71"
                  className="text-[rgb(214,185,30)] drop-shadow-[0_0_5px_gold]"
                >
                  <path
                    d="M12 1V70M12 70L7 65M12 70L17 65"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </article>
          </section>

          <section
            id="birth"
            className="relative min-h-[70vh] md:min-h-screen w-full overflow-hidden bg-transparent py-16 scroll-mt-10 flex flex-col justify-center"
          >
            <div className="z-10 text-center px-4 mb-10">
              <p className="text-[#d4af37] text-xs md:text-sm tracking-[0.4em] uppercase mb-2 font-['Comic_Relief',system-ui]">
                Behold, the Lamb of God
              </p>
              <h2 className="font-['Clicker_Script',cursive] text-5xl md:text-6xl text-[#dfb11b] drop-shadow-[0_0_12px_#d4af3760]">
                The Story of Christmas
              </h2>
              <div className="w-24 h-px bg-[#d4af37]/60 mx-auto mt-3" />
            </div>

            <div className=" z-10 w-auto overflow-x-auto pb-6 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-[#d4af37]/50 [&::-webkit-scrollbar-thumb]:rounded-full snap-x snap-mandatory flex gap-6 mx-6 md:mx-16 rounded-2xl bg-transparent ">
                {christStory.map((card) => (
                  <Card key={card.id} card={card}/>
                ))}
              
            </div>

            <p className="relative z-10 text-center text-white/80 text-sm md:text-base font-['Comic_Relief',system-ui] px-6 mt-4">
              <span className="text-[#d4af37]">✦</span> For unto us a Child is
              born — the true light of Christmas{" "}
              <span className="text-[#d4af37]">✦</span>
            </p>
          </section>

          <section
            id="santa"
            className="min-h-[85vh] w-full overflow-hidden px-6 md:px-16 py-12 flex items-center bg-transparent scroll-mt-10"
          >
            <div className=" z-10 w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-16">
              <div className=" flex items-center justify-center group">
                <div className="relative w-full max-w-sm h-107 flex items-center justify-center bg-linear-to-br from-[#17432f]/60 via-[#08291f]/80 to-[#001812] border border-[#d4af37]/40 shadow-[0_20px_50px_rgba(0,0,0,0.6),0_0_40px_rgba(212,175,55,0.1)] rounded-2xl transition-transform duration-500 group-hover:scale-[1.02]">
                  <div className="absolute inset-3 border border-[#d4af37]/20 pointer-events-none rounded-xl" />

                  <span className="absolute top-5 left-5 text-[#d4af37] text-xl animate-pulse">
                    ✦
                  </span>
                  <span className="absolute top-5 right-5 text-[#d4af37] text-xl animate-pulse delay-100">
                    ✧
                  </span>
                  <span className="absolute bottom-5 left-5 text-[#d4af37] text-xl animate-pulse delay-300">
                    ✧
                  </span>
                  <span className="absolute bottom-5 right-5 text-[#d4af37] text-xl animate-pulse delay-200">
                    ✦
                  </span>

                  <img
                    src="https://cdn.pngedits.com/uploads/preview/merry-christmas-santa-clus-png-download-hd-11634018153bwmvvsoaqd.png"
                    alt="Santa Claus"
                    className="relative z-10 h-[95%] max-w-[95%] object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.7)] transition-transform duration-700 group-hover:-translate-y-2 px-3"
                  />

                  <div className="absolute bottom-0 translate-y-1/2 bg-[#8f0808] border border-[#d4af37]/60 px-8 py-2 shadow-[0_10px_20px_rgba(0,0,0,0.6)] rounded-sm rubberButton">
                    <p className="text-white text-xs tracking-[0.3em] uppercase font-['Comic_Relief',system-ui]">
                      Santa Claus
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative z-10 flex flex-col justify-center text-center md:text-left">
                <p className="text-[#d4af37] tracking-[0.3em] uppercase text-xs md:text-sm font-['Comic_Relief',system-ui] mb-3">
                  The Man Behind the Magic
                </p>

                <h2 className="text-5xl md:text-6xl lg:text-7xl leading-[1.1] text-white mb-6 font-['Clicker_Script',cursive] drop-shadow-[0_4px_10px_rgba(212,175,55,0.2)]">
                  Who is
                  <br />
                  <span className="text-[#dfb11b]">Santa Claus?</span>
                </h2>

                <div className="space-y-4 text-[#fafafa]/90 text-sm md:text-base leading-relaxed font-['Comic_Relief',system-ui] py-4 px-6 border-l-2 border-y rounded-r-xl border-[#d4af37]/40 bg-black/20 backdrop-blur-sm max-h-[38vh] overflow-y-auto [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-[#d4af37]/50 [&::-webkit-scrollbar-thumb]:rounded-full hover:border-[#d4af37]/60 transition-colors">
                  <p>
                    Known around the world as
                    <span className="text-[#d4af37] font-bold">
                      {" "}
                      Santa Claus
                    </span>
                    , he is one of the most beloved figures of Christmas. With
                    his snowy white beard, cheerful smile, and famous red suit,
                    he represents the joy and generosity of the festive season.
                  </p>

                  <p>
                    Santa is traditionally said to live at the
                    <span className="text-[#d4af37] font-bold">
                      {" "}
                      North Pole
                    </span>
                    , where he spends the year preparing gifts with his
                    hardworking elves. His magical workshop is filled with toys,
                    decorations, and the excitement of Christmas.
                  </p>

                  <p>
                    On
                    <span className="text-[#d4af37] font-bold">
                      {" "}
                      Christmas Eve
                    </span>
                    , Santa sets off on his legendary journey in a sleigh pulled
                    by flying reindeer. He travels from home to home, delivering
                    presents to children around the world.
                  </p>

                  <p>
                    Beyond the gifts and the magic, Santa represents
                    <span className="text-[#d4af37] font-bold">
                      {" "}
                      kindness, generosity, and the spirit of giving
                    </span>
                    . His story reminds us that Christmas is not just about
                    receiving presents, but also about sharing happiness with
                    others.
                  </p>

                  <p>
                    Today, Santa Claus remains a symbol of wonder, imagination,
                    and the special feeling that makes Christmas a time of joy
                    for people everywhere.
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-center md:justify-start gap-4">
                  <div className="flex items-center gap-3 bg-black/40 backdrop-blur-md p-3 pr-6 rounded-xl border border-[#d4af37]/20 shadow-lg rubberButton">
                    <div className="w-10 h-10 bg-[#c80000] flex items-center justify-center text-white text-xl rounded-lg shadow-[0_0_10px_rgba(200,0,0,0.5)]">
                      ❄
                    </div>
                    <div className="text-left">
                      <p className="text-white font-bold text-sm font-['Comic_Relief',system-ui]">
                        North Pole
                      </p>
                      <p className="text-[#d4af37] text-xs font-['Comic_Relief',system-ui]">
                        His Legendary Home
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 bg-black/40 backdrop-blur-md p-3 pr-6 rounded-xl border border-[#d4af37]/20 shadow-lg rubberButton">
                    <div className="w-10 h-10 bg-[#c80000] flex items-center justify-center text-white text-xl rounded-lg shadow-[0_0_10px_rgba(200,0,0,0.5)]">
                      🎁
                    </div>
                    <div className="text-left">
                      <p className="text-white font-bold text-sm font-['Comic_Relief',system-ui]">
                        Christmas Eve
                      </p>
                      <p className="text-[#d4af37] text-xs font-['Comic_Relief',system-ui]">
                        Night of Giving
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section
            id="explore"
            className="relative min-h-[85vh] md:min-h-screen grid grid-cols-1 md:grid-cols-2 justify-items-center w-full bg-transparent text-white font-['Comic_Relief',system-ui] transition-all duration-300 overflow-hidden scroll-mt-10"
          >
            <div className="absolute top-10 left-0 w-full z-20 text-center px-4">
              <p className="text-[#d4af37] text-xs md:text-sm tracking-[0.4em] uppercase mb-2">
                A Little Christmas Wonder
              </p>
              <h2 className="font-['Clicker_Script',cursive] text-5xl md:text-6xl text-[#dfb11b] drop-shadow-[0_0_12px_#d4af3760]">
                Experience the Christmas Magic
              </h2>
              <div className="w-24 h-px bg-[#d4af37]/60 mx-auto mt-3" />
            </div>

            <div className="min-h-screen flex items-end md:items-center justify-center w-full pt-15 md:pt-0">
              <div className="w-140 h-135 relative overflow-clip rounded-b-[205px]">
                <img
                  className="w-full h-157 object-cover"
                  src="https://static.vecteezy.com/system/resources/previews/053/649/073/non_2x/winter-wonderland-snow-covered-evergreen-tree-nature-landscape-outdoor-tranquil-viewpoint-free-png.png"
                  alt="Christmas tree"
                />

                <FaStar
                  style={{
                    color: isOn ? color : "transparent",
                    filter: `drop-shadow(0px 0px ${bright / 4}px ${color})`,
                    opacity: isOn ? bright / 100 : 0,
                  }}
                  className="absolute top-7 text-6xl left-1/2 -translate-x-10.5 transition-all duration-300"
                />
              </div>
            </div>

            <div className="md:min-h-screen flex items-start md:items-center  mt-10 justify-center w-full px-4">
              <article className="relative  overflow-hidden bg-linear-to-br from-[#062b20] via-[#001812] to-[#000d09] text-white w-80 h-fit flex flex-col gap-4 rounded-xl border border-[#d4af37]/60 p-5 text-center z-10 shadow-[0_12px_35px_#0009,inset_0_0_20px_#d4af3710]">
                <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-transparent via-[#d4af37] to-transparent" />

                <div>
                  <p className="text-[#d4af37] text-xs tracking-[0.3em] uppercase mb-2">
                    North Pole Decorations
                  </p>
                  <h1 className="font-['Clicker_Script',cursive] text-4xl text-[#dfb11b]">
                    Light Controls
                  </h1>
                  <div className="w-16 h-px bg-[#d4af37]/60 mx-auto mt-3" />
                </div>

                <div className="flex flex-col items-center gap-3">
                  <h6 className="uppercase tracking-widest text-sm text-white/80">
                    Christmas Star
                  </h6>

                  <button
                    className={`p-1 w-14 rounded-full cursor-pointer transition-all duration-500 ${
                      isOn
                        ? "bg-[#147a35] shadow-[0_0_12px_#22c55e80]"
                        : "bg-[#8b1a1a] shadow-[0_0_12px_#ef444480]"
                    }`}
                    onClick={() => setIsOn(!isOn)}
                  >
                    <span
                      className={`h-5 aspect-square rounded-full block transition-all duration-500 bg-white shadow-md ${
                        isOn ? "translate-x-7" : ""
                      }`}
                    />
                  </button>

                  <span
                    className={`text-xs tracking-widest uppercase ${isOn ? "text-green-400" : "text-red-400"}`}
                  >
                    {isOn ? "Lights On" : "Lights Off"}
                  </span>
                </div>

                <div className="h-px bg-[#d4af37]/20" />

                <div>
                  <h6 className="uppercase tracking-widest text-sm text-[#d4af37] mb-4">
                    Light Color
                  </h6>

                  <div className="flex w-full px-3 justify-center my-2 gap-2">
                    <button
                      onClick={() => setColor("gold")}
                      className={`py-4 cursor-pointer px-2 rounded-full transition-all ease-in-out duration-450 ${color === "gold" ? "shadow-[0_0_5px_gold] scale-y-[1.4]" : ""} bg-[gold]`}
                    ></button>

                    <button
                      onClick={() => setColor("red")}
                      className={`py-4 px-2 rounded-full cursor-pointer transition-all ease-in-out duration-450 ${color === "red" ? "shadow-[0_0_5px_red] scale-y-[1.4]" : ""} bg-[red]`}
                    ></button>

                    <button
                      onClick={() => setColor("blue")}
                      className={`py-4 px-2 cursor-pointer rounded-full transition-all ease-in-out duration-450 ${color === "blue" ? "shadow-[0_0_5px_blue] scale-y-[1.4]" : ""} bg-[blue]`}
                    ></button>

                    <button
                      onClick={() => setColor("green")}
                      className={`py-4 px-2 cursor-pointer rounded-full transition-all ease-in-out duration-450 ${color === "green" ? "shadow-[0_0_5px_green] scale-y-[1.4]" : ""} bg-[Green]`}
                    ></button>
                  </div>
                </div>

                <div className="h-px bg-[#d4af37]/20" />

                <div>
                  <div className="flex justify-between items-center mb-3">
                    <h6 className="uppercase tracking-widest text-sm text-[#d4af37]">
                      Brightness
                    </h6>
                    <span className="text-[#dfb11b] font-bold tabular-nums">
                      {bright}%
                    </span>
                  </div>

                  <input
                    type="range"
                    min="0"
                    max="100"
                    disabled={!isOn}
                    style={{ accentColor: color }}
                    className="w-full cursor-pointer disabled:opacity-20 disabled:cursor-not-allowed"
                    onChange={(e) => setBright(Number(e.target.value))}
                    value={bright}
                  />

                  <p className="text-[10px] text-white/40 mt-2 tracking-wider">
                    ADJUST YOUR CHRISTMAS STAR GLOW
                  </p>
                </div>

                <div className="text-[#d4af37]/50 text-xs tracking-[0.2em] uppercase">
                  ✦ Merry Christmas ✦
                </div>
              </article>
            </div>
          </section>

          <section
            id="craft"
            className="relative min-h-[70vh] md:min-h-screen w-full overflow-hidden bg-transparent px-6 md:px-16 py-16 flex items-center scroll-mt-10"
          >
            <div className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-12">
              <div className="relative z-10 flex flex-col justify-center text-center md:text-left">
                <p className="text-[#d4af37] tracking-[0.3em] uppercase text-xs md:text-sm font-['Comic_Relief',system-ui] mb-3">
                  The Magic Behind Christmas
                </p>

                <h2 className="text-5xl md:text-6xl lg:text-7xl leading-[1.1] text-white mb-5 font-['Clicker_Script',cursive]">
                  Welcome to
                  <br />
                  <span className="text-[#dfb11b]">Santa's Toy Factory</span>
                </h2>

                <div className="space-y-3 text-[#fafafa] text-sm md:text-base leading-relaxed font-['Comic_Relief',system-ui] py-3 border-l-2 border-y rounded-s-xl rounded-e-sm border-[#d4af37]/30 pl-5 pr-3 max-h-[42vh] overflow-y-auto [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-[#d4af37]/50 [&::-webkit-scrollbar-thumb]:rounded-full">
                  <p>
                    Hidden deep within the snowy
                    <span className="text-[#d4af37]"> North Pole</span>, Santa's
                    Toy Factory is a magical workshop where
                    <span className="text-[#d4af37]">
                      {" "}
                      imagination meets craftsmanship
                    </span>
                    . It is home to hundreds of hardworking elves who dedicate
                    their days to creating Christmas gifts.
                  </p>

                  <p>
                    The factory's purpose is simple yet extraordinary: to bring
                    <span className="text-[#d4af37]">
                      {" "}
                      happiness to children{" "}
                    </span>
                    around the world. Every toy is made with care, creativity,
                    and the belief that even the smallest gift can create a
                    wonderful memory.
                  </p>

                  <p>
                    Inside the workshop, different teams of elves take care of
                    every stage of production. From
                    <span className="text-[#d4af37]">
                      {" "}
                      designing and crafting{" "}
                    </span>
                    toys to decorating, wrapping, and preparing them for Santa's
                    annual journey, every detail matters.
                  </p>

                  <p>
                    At the heart of the factory lies Santa's famous
                    <span className="text-[#d4af37]"> magical workshop</span>,
                    filled with colourful toys, busy workbenches, cheerful
                    elves, and the sound of Christmas cheer.
                  </p>

                  <p>
                    Once the toys are ready, they are carefully packed into
                    Santa's gift sacks, ready to travel across the world on
                    <span className="text-[#d4af37]"> Christmas Eve</span>. Each
                    creation carries more than just a present; it carries a
                    little piece of Christmas magic.
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <div className="flex items-center gap-3 bg-black/30 p-3 rounded-xl border border-white/5 shadow-lg rubberButton">
                    <div className="w-10 h-10 bg-[#c80000] rounded-lg flex items-center justify-center text-white text-xl shadow-[0_0_15px_rgba(200,0,0,0.3)]">
                      ❄
                    </div>
                    <div>
                      <p className="text-white font-bold font-['Comic_Relief',system-ui] text-sm">
                        The North Pole
                      </p>
                      <p className="text-[#d4af37] text-xs font-['Comic_Relief',system-ui]">
                        Santa's Magical Workshop
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 bg-black/30 p-3 rounded-xl border border-white/5 shadow-lg rubberButton">
                    <div className="w-10 h-10 bg-[#c80000] rounded-lg flex items-center justify-center text-white text-xl shadow-[0_0_15px_rgba(200,0,0,0.3)]">
                      ✦
                    </div>
                    <div>
                      <p className="text-white font-bold font-['Comic_Relief',system-ui] text-sm">
                        Christmas Eve
                      </p>
                      <p className="text-[#d4af37] text-xs font-['Comic_Relief',system-ui]">
                        The Great Gift Delivery
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative min-h-[80vh] flex flex-col items-start ms-10 sm:items-center sm:ms-0 justify-start gap-5">
                <div className="w-full flex flex-col items-center"><h5 className="text-[#d4af37] text-3xl md:text-4xl lg:text-5xl font-['Clicker_Script',cursive]">
                  you have Crafted
                </h5>

                <div className="relative w-50 h-50 min-w-0 flex items-center justify-center bg-linear-to-br from-[#17432f]/60 via-[#06251b]/50 to-[#001812]/80 border border-[#d4af37]/40 shadow-[0_0_25px_rgba(212,175,55,0.12),inset_0_0_20px_rgba(212,175,55,0.08)] rounded-3xl">
                  <div className="absolute inset-2 border border-[#d4af37]/20 pointer-events-none rounded-2xl" />

                  <img
                    className="relative z-10 h-full w-full object-contain p-4 drop-shadow-[0_10px_12px_rgba(0,0,0,0.5)]"
                    src={currentToy}
                    alt={currentToy}
                  />
                </div></div>

                <div className="relative">
                  <img
                    src={elf}
                    alt="Christmas Elf"
                    className="relative z-10 w-46 object-contain drop-shadow-[0_10px_20px_rgba(0,120,0,0.1)]"
                  />

                  <div className="absolute w-5 aspect-square rounded-full bg-[#f00b1aee] shadow-[inset_0_0_3px_#700008] top-25 right-23 z-5" />

                  <img
                    key={`Arm-${hammer}`}
                    className={`w-23 absolute top-19.5 right-25 scale-x-70 rotate-40 z-0 ${
                      hammer > 0 ? "hammer" : ""
                    }`}
                    src={elfArm}
                    alt="arm"
                  />

                  <img
                    className="w-32 z-1 absolute top-1/2 translate-20 left-2/3"
                    src={frontBox}
                    alt="box"
                  />

                  <img
                    className="w-32 z-10 absolute top-1/2 translate-20 left-2/3"
                    src={box}
                    alt="box"
                  />

                  <img
                    key={hammer}
                    className={`w-13 h-16 object-contain z-5 opacity-0 absolute top-1/2 translate-y-9 left-1/2 translate-x-17 teddyFall ${
                      hammer > 0 ? "playTeddy" : ""
                    }`}
                    src={currentToy}
                    alt="toy"
                  />
                   <button
                  className="absolute -bottom-20 left-7 bg-linear-to-b from-[#ff0000] to-[#500000] text-[1.5rem] px-8 py-1 rounded-full tracking-widest cursor-pointer font-['Comic_Relief',system-ui] shadow-[0_4px_10px_#0007,inset_1px_2px_4px_#fff7] overflow-hidden text-white"
                  onClick={() => {
                    setCurrentToy(
                      toys[Math.floor(Math.random() * toys.length)],
                    );
                    setHammer((prev) => prev + 1);
                  }}
                >
                  {Array(70)
                    .fill(
                      <span className="text-shadow-[0_0_3px_gold]">
                        &#9733;
                      </span>,
                    )
                    .map((each, index) => (
                      <span
                        key={index}
                        className="animate-wiggle-float absolute pointer-events-none"
                        style={{
                          fontSize: Math.floor(Math.random() * 3) + 1,
                          top: Math.random() * 50,
                          left: Math.random() * 150,
                          animationDuration: `${Math.random() * 10 + 5}s`,
                        }}
                      >
                        {each}
                      </span>
                    ))}
                  Craft
                </button>
                </div>

               
              </div>
            </div>
          </section>

          <section
            id="history"
            className="bg-transparent min-h-[70vh] md:min-h-screen w-full relative overflow-hidden flex flex-col justify-center px-8 md:px-20 py-10 scroll-mt-10"
          >
            <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
              <div className="relative flex justify-center drop-shadow-[0_0_15px_#d4af37]/30 md:drop-shadow-[0_0_50px_#d4af37]/30">
                <div className="p-3 border-2 border-[#d4af37]/50 w-fit rounded-t-full">
                  <div className="relative h-[70vh] max-h-150 w-full max-w-112.5 rounded-t-full rounded-b-3xl overflow-hidden shadow-[0_0px_50px_rgba(0,0,0,0.8)] border-2 border-[#d4af37]/50 group">
                    <img
                      src="https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Jaroslav_%C4%8Cerm%C3%A1k_%281831_-_1878%29_-_Sv._Mikul%C3%A1%C5%A1_%28cropped%29.jpg/250px-Jaroslav_%C4%8Cerm%C3%A1k_%281831_-_1878%29_-_Sv._Mikul%C3%A1%C5%A1_%28cropped%29.jpg"
                      alt="Saint Nicholas"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                    />

                    <div className="absolute inset-0 bg-linear-to-t from-[#001812] via-transparent to-transparent"></div>

                    <div className="absolute bottom-4 left-8">
                      <p className="text-[#d4af37] text-xs font-bold text-shadow-[0_0_8px_black] tracking-widest uppercase font-['Comic_Relief',system-ui]">
                        Historical Figure
                      </p>
                      <p className="text-white font-['Clicker_Script',cursive] text-4xl mt-1">
                        Saint Nicholas
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative z-10 flex flex-col justify-center">
                <p className="text-[#d4af37] tracking-[0.3em] uppercase text-sm md:text-base font-['Comic_Relief',system-ui] mb-4">
                  The True Story
                </p>

                <h2 className="text-[3.5rem] md:text-[4rem] leading-[1.1] text-white mb-8 font-['Clicker_Script',cursive]">
                  Before the Red Suit
                  <br />
                  <span className="text-[#dfb11b]"> Santa's True Origin</span>
                </h2>

                <div className="space-y-3 text-[#fafafa] text-sm md:text-lg leading-relaxed font-['Comic_Relief',system-ui] py-3 border-l-2 border-y rounded-s-xl rounded-e-sm border-[#d4af37]/30 pl-6 pr-2 max-h-[50vh] overflow-y-auto [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-[#d4af37]/50 [&::-webkit-scrollbar-thumb]:rounded-full">
                  <p>
                    Long before the sleigh and the chimney, there was a man
                    named <strong className="text-[#d4af37]"> Nicholas</strong>.
                    Born into wealth in the
                    <span className="text-[#d4af37]"> 4th century</span>, he
                    became the
                    <span className="text-[#d4af37]"> Bishop of Myra </span>
                    (modern-day Turkey).
                  </p>

                  <p>
                    He was known for his
                    <span className="text-[#d4af37]">
                      {" "}
                      quiet, radical generosity
                    </span>
                    . The most famous tale tells of a poor father who could not
                    afford dowries for his three daughters. Facing a life of
                    destitution, they were saved when
                    <span className="text-[#d4af37]"> bags of gold</span>
                    —thrown by an unknown hand—landed in their window at night.
                  </p>

                  <p>
                    That hand belonged to Nicholas. He gave away his
                    <span className="text-[#d4af37] font-bold">
                      {" "}
                      entire inheritance in secret
                    </span>
                    , asking for nothing in return. He became the
                    <span className="text-[#d4af37] font-bold">
                      {" "}
                      patron saint of children, sailors, and the falsely
                      accused{" "}
                    </span>
                    .
                  </p>

                  <p>
                    For hundreds of years, people across Europe honored him on
                    his feast day,
                    <span className="text-[#d4af37]"> December 6</span>, leaving
                    small gifts and treats in children's shoes in memory of his
                    midnight generosity. In the Netherlands, he was
                    affectionately known as
                    <span className="text-[#d4af37]"> Sinterklaas</span>—a
                    kindly, white-bearded figure in bishop's robes who arrived
                    each December bearing gifts.
                  </p>

                  <p>
                    When Dutch immigrants sailed to
                    <span className="text-[#d4af37]"> New Amsterdam </span>
                    (modern-day New York) in the 17th and 18th centuries, they
                    carried Sinterklaas with them. As English-speaking neighbors
                    picked up the tradition, Sinterklaas slowly softened in
                    pronunciation into
                    <span className="text-[#d4af37]"> "Santa Claus."</span>
                  </p>

                  <p>
                    In the 1800s, American writers and artists wove together
                    these old-world memories with winter folklore.
                    <span className="text-[#d4af37]"> Washington Irving </span>
                    wrote of a pipe-smoking St. Nicholas flying over rooftops,
                    <span className="text-[#d4af37]">
                      {" "}
                      Clement Clarke Moore{" "}
                    </span>
                    imagined eight tiny reindeer and a sleigh full of toys in
                    <span className="text-[#d4af37]">
                      {" "}
                      "Twas the Night Before Christmas,"{" "}
                    </span>
                    and illustrator
                    <span className="text-[#d4af37]"> Thomas Nast </span> gave
                    him his snowy North Pole workshop and familiar rosy-cheeked
                    look.
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-4 bg-black/30 p-4 rounded-xl border border-white/5 w-fit shadow-lg rubberButton">
                  <div className="w-10 h-10 rounded-full bg-[#c80000] flex items-center justify-center text-white font-bold text-lg shadow-[0_0_15px_rgba(200,0,0,0.5)]">
                    270
                  </div>
                  <div>
                    <p className="text-white font-bold font-['Comic_Relief',system-ui]">
                      AD 270 – 343
                    </p>
                    <p className="text-[#d4af37] text-sm font-['Comic_Relief',system-ui]">
                      The Life of Saint Nicholas
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <footer className="relative w-full overflow-hidden bg-linear-to-b from-[#062b20] via-[#001812] to-[#000904] border-t border-[#d4af37]/30 px-6 md:px-16 pt-14 pb-6">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-linear-to-r from-transparent via-[#d4af37] to-transparent shadow-[0_0_15px_gold]" />

            <div className="absolute top-10 left-[10%] text-[#d4af37]/20 text-3xl animate-pulse pointer-events-none">
              ✦
            </div>
            <div className="absolute bottom-20 left-[25%] text-[#d4af37]/20 text-xl animate-pulse pointer-events-none">
              ✧
            </div>
            <div className="absolute bottom-16 right-[25%] text-[#d4af37]/20 text-3xl animate-pulse pointer-events-none">
              ✦
            </div>

            <div className="relative z-10 max-w-7xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
                <div className="flex flex-col items-center md:items-start gap-4">
                  <a
                    href="#Home"
                    className="font-['Clicker_Script',cursive] text-4xl md:text-5xl text-[#dfb11b] drop-shadow-[0_0_10px_#d4af3740]"
                  >
                    The Northern Star <span className="text-[#c80000]">✦</span>
                  </a>

                  <p className="max-w-xs text-white/60 text-sm leading-relaxed font-['Comic_Relief',system-ui]">
                    A little place filled with Christmas wonder, festive magic,
                    and the joy of giving.
                  </p>
                </div>

                <div className="flex flex-col items-center gap-4 font-['Comic_Relief',system-ui]">
                  <h3 className="text-[#dfb11b] text-xl font-['Clicker_Script',cursive]">
                    Explore the Magic
                  </h3>

                  <div className="flex flex-col gap-3 text-sm text-white/60">
                    {[
                      ["Birth", "#birth"],
                      ["About Santa", "#santa"],
                      ["Christmas Experience", "#explore"],
                      ["Toy Factory", "#craft"],
                      ["Saint Nicholas", "#history"],
                    ].map(([label, link]) => (
                      <a
                        key={link}
                        href={link}
                        className="hover:text-[#d4af37] hover:translate-x-1 transition-all duration-300"
                      >
                        ✦ {label}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col items-center md:items-end gap-4">
                  <h3 className="text-[#dfb11b] text-3xl font-['Clicker_Script',cursive]">
                    Believe in the Magic
                  </h3>

                  <p className="text-white/60 text-sm text-center md:text-right leading-relaxed max-w-xs font-['Comic_Relief',system-ui]">
                    May your days be filled with warmth, your hearts with
                    happiness, and your Christmas with unforgettable memories.
                  </p>
                </div>
              </div>

              <div className="h-px flex-1 bg-linear-to-r from-transparent via-[#d4af37]/50 to-transparent my-10" />

              <div className="flex flex-col md:flex-row justify-between items-center gap-3 text-center font-['Comic_Relief',system-ui]">
                <p className="text-white/40 text-xs">
                  © {new Date().getFullYear()} The Northern Star. All rights
                  reserved.
                </p>

                <p className="text-[#d4af37]/70 text-xs tracking-widest">
                  MADE WITH ✦ CHRISTMAS MAGIC
                </p>
              </div>
            </div>
          </footer>
        </div>
      </main>
    </>
  );
}

export default App;

import { useId } from "react";
import { pepperColor, produceKind } from "../../services/produceKind";

const leaf = { base: "#3fa53a", dark: "#23752b" };

/** One solid form lit from the top left: shaded edge, base colour, soft highlight. */
const Form = ({ d, base, shade, light, glow = [66, 92, 14, 22], children }) => {
  const id = useId();
  const [cx, cy, rx, ry] = glow;
  return (
    <>
      <clipPath id={id}><path d={d} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <path d={d} fill={shade} />
        <path d={d} fill={base} transform='translate(-13 -11)' />
        {children}
        {light && <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={light} transform={`rotate(28 ${cx} ${cy})`} />}
      </g>
    </>
  );
};

const Line = (props) => <path fill='none' strokeLinecap='round' {...props} />;

const Calyx = ({ x = 100, y = 56, size = 1, angles = [-118, -72, -28, 28, 72, 118] }) => (
  <g transform={`translate(${x} ${y}) scale(${size} ${size * 0.72})`}>
    {angles.map((angle, index) => (
      <path key={angle} d='M0 8C15 -6 14 -32 2 -52C-13 -34 -14 -8 0 8Z' fill={index % 2 ? leaf.dark : leaf.base} transform={`rotate(${angle + 180})`} />
    ))}
    <circle r='11' fill={leaf.dark} />
  </g>
);

const peppers = {
  yellow: ["#ffc420", "#e59408", "#ffe68a"],
  green: ["#4fb03d", "#2c7f2c", "#a5e08a"],
  red: ["#ee3a24", "#b81d14", "#ff9583"],
};

const drawings = {
  tomato: () => (
    <>
      <Form d='M100 54C132 38 186 54 188 110C190 160 146 186 100 186C54 186 10 160 12 110C14 54 68 38 100 54Z' base='#f03a1f' shade='#b91f10' light='#ff9a80' glow={[50, 100, 12, 24]} />
      <Calyx y={58} size={0.95} />
      <Line d='M100 56C99 42 104 32 114 24' stroke={leaf.dark} strokeWidth='9' />
    </>
  ),
  pepper: ({ color = "yellow" }) => {
    const [base, shade, light] = peppers[color];
    return (
      <>
        <Form d='M100 58C118 42 170 46 174 94C177 132 162 188 135 188C121 188 112 181 100 181C88 181 79 188 65 188C38 188 23 132 26 94C30 46 82 42 100 58Z' base={base} shade={shade} light={light} glow={[50, 98, 9, 26]}>
          <Line d='M80 62C62 98 64 146 82 184' stroke={shade} strokeWidth='5' opacity='.55' />
          <Line d='M124 62C142 98 138 146 122 184' stroke={shade} strokeWidth='5' opacity='.55' />
        </Form>
        <path d='M66 58C76 42 124 42 134 58C122 68 112 60 100 66C88 60 78 68 66 58Z' fill={leaf.base} />
        <Line d='M100 54C98 38 104 26 120 18' stroke={leaf.dark} strokeWidth='13' />
      </>
    );
  },
  chilli: () => (
    <>
      <Form d='M46 58C66 34 100 42 108 76C116 116 138 144 186 158C138 178 84 158 60 118C48 98 38 76 46 58Z' base='#ee3322' shade='#ad1712' light='#ff9382' glow={[68, 88, 6, 22]} />
      <path d='M38 66C44 40 84 26 104 60C86 56 78 68 68 60C60 72 48 62 38 66Z' fill={leaf.base} />
      <Line d='M66 44C58 32 48 24 32 24' stroke={leaf.dark} strokeWidth='10' />
    </>
  ),
  onion: () => (
    <>
      {[84, 93, 101, 110, 118].map((x, index) => <Line key={x} d={`M${x} 178L${x - 6 + index * 3} 196`} stroke='#cdb38b' strokeWidth='3' />)}
      <Form d='M100 16C102 48 118 60 142 72C178 90 192 114 184 140C174 172 134 184 100 184C66 184 26 172 16 140C8 114 22 90 58 72C82 60 98 48 100 16Z' base='#a62c74' shade='#6f174d' light='#e58cc0' glow={[46, 114, 9, 24]}>
        {["M100 20C70 78 62 136 88 186", "M100 20C130 78 138 136 112 186", "M100 20C48 84 26 120 52 176", "M100 20C152 84 174 120 148 176"].map((d) => (
          <Line key={d} d={d} stroke='#d772ab' strokeWidth='2.5' opacity='.75' />
        ))}
      </Form>
    </>
  ),
  potato: () => (
    <Form d='M48 60C78 22 142 26 170 66C196 104 180 162 130 174C82 186 28 170 18 126C12 100 30 82 48 60Z' base='#e2ae62' shade='#b07a36' light='#f7d9a4' glow={[58, 84, 12, 24]}>
      {[[112, 66, -10], [142, 112, 24], [92, 132, 0], [52, 126, 16], [120, 154, -8]].map(([x, y, turn]) => (
        <g key={x} transform={`rotate(${turn} ${x} ${y})`}>
          <ellipse cx={x} cy={y} rx='8' ry='4' fill='#a06c2c' />
          <ellipse cx={x} cy={y + 3} rx='8' ry='3' fill='#f0c684' />
        </g>
      ))}
    </Form>
  ),
  cabbage: () => (
    <>
      <path d='M22 78C4 118 26 176 74 186C124 200 184 174 190 122C196 74 170 30 122 20C76 12 36 38 22 78Z' fill='#3d8f33' />
      <Form d='M36 72C50 36 96 18 136 34C176 50 188 98 172 134C156 172 106 186 70 168C32 150 20 110 36 72Z' base='#9bd356' shade='#62a838' light='#d6f3a0' glow={[66, 66, 10, 22]}>
        <path d='M100 176C84 130 96 74 152 40C196 70 196 150 100 176Z' fill='#83c445' />
        <path d='M96 178C34 160 16 98 50 58C96 76 112 126 96 178Z' fill='#b5e272' />
        {["M99 172C104 128 118 84 150 50", "M106 140C124 132 142 128 164 130", "M114 108C132 102 146 98 168 98", "M95 172C90 130 76 90 52 66", "M88 128C72 124 54 124 38 130", "M78 100C64 98 52 98 38 102"].map((d) => (
          <Line key={d} d={d} stroke='#e6f7bd' strokeWidth='4' />
        ))}
      </Form>
    </>
  ),
  apple: () => (
    <>
      <Line d='M100 68C98 48 102 34 112 20' stroke='#6b4023' strokeWidth='8' />
      <path d='M108 46C118 20 150 14 172 24C162 48 134 58 108 46Z' fill={leaf.base} />
      <Form d='M100 66C122 42 186 48 184 108C182 154 146 190 122 188C112 187 108 182 100 182C92 182 88 187 78 188C54 190 18 154 16 108C14 48 78 42 100 66Z' base='#e8283c' shade='#a81228' light='#ff97a0' glow={[48, 98, 11, 25]} />
      <path d='M78 64C90 74 110 74 122 64C112 60 106 64 100 66C94 64 88 60 78 64Z' fill='#7d0c1e' />
    </>
  ),
  strawberry: () => (
    <>
      <Form d='M100 50C142 34 184 58 176 98C168 144 126 190 100 192C74 190 32 144 24 98C16 58 58 34 100 50Z' base='#f22f46' shade='#b5142c' light='#ff97a4' glow={[46, 88, 7, 18]}>
        {[[70, 84], [104, 90], [138, 84], [54, 114], [88, 120], [122, 118], [152, 110], [74, 146], [106, 150], [134, 144], [94, 174]].map(([x, y]) => (
          <ellipse key={`${x}-${y}`} cx={x} cy={y} rx='3.6' ry='5.6' fill='#ffd96b' />
        ))}
      </Form>
      <Calyx y={52} size={1.05} />
      <Line d='M100 50C100 36 106 28 116 20' stroke={leaf.dark} strokeWidth='8' />
    </>
  ),
  pumpkin: () => (
    <>
      <Line d='M102 62C98 42 106 30 124 24' stroke={leaf.dark} strokeWidth='14' />
      {[[46, 34, "#cf5c08"], [154, 34, "#b84d05"], [70, 38, "#ee7a14"], [130, 38, "#db680b"], [100, 36, "#ff9127"]].map(([x, rx, fill]) => (
        <ellipse key={x} cx={x} cy='120' rx={rx} ry={x === 100 ? 64 : 60} fill={fill} />
      ))}
      <ellipse cx='88' cy='92' rx='7' ry='20' fill='#ffc283' transform='rotate(12 88 92)' />
      <ellipse cx='52' cy='100' rx='6' ry='18' fill='#ffa75a' transform='rotate(18 52 100)' />
    </>
  ),
  carrot: () => (
    <g transform='rotate(38 100 100)'>
      {[[-34, leaf.dark], [30, leaf.dark], [-14, leaf.base], [12, leaf.base]].map(([angle, fill]) => (
        <path key={angle} d='M100 62C84 40 86 14 100 -6C114 14 116 40 100 62Z' fill={fill} transform={`rotate(${angle} 100 62)`} />
      ))}
      <Form d='M100 206C84 186 58 104 62 76C66 50 134 50 138 76C142 104 116 186 100 206Z' base='#ff8a1f' shade='#d65f06' light='#ffc185' glow={[78, 88, 6, 18]}>
        {["M54 96C66 100 76 100 84 97", "M146 112C132 118 122 118 112 114", "M62 132C74 136 84 136 92 132", "M136 150C126 154 116 154 108 150", "M78 168C86 171 94 171 100 168"].map((d) => (
          <Line key={d} d={d} stroke='#c95504' strokeWidth='4' />
        ))}
      </Form>
    </g>
  ),
  sprout: () => (
    <>
      <path d='M100 104C96 60 60 34 16 40C18 84 54 112 100 104Z' fill={leaf.dark} />
      <path d='M100 104C104 52 142 20 188 28C188 76 150 110 100 104Z' fill={leaf.base} />
      <Line d='M100 104C82 80 60 62 38 54M100 104C120 78 142 56 164 44' stroke='#bfe69b' strokeWidth='4' />
      <Line d='M100 100V160' stroke={leaf.dark} strokeWidth='10' />
      <path d='M28 172C40 144 70 142 100 142C130 142 160 144 172 172C174 184 26 184 28 172Z' fill='#6d3d22' />
      <path d='M44 164C56 150 78 148 100 148C90 158 66 160 44 164Z' fill='#93582f' />
    </>
  ),
};

/** Drawing of a crop, picked from its name. */
const Produce = ({ name, kind = produceKind(name), className = "" }) => {
  const Drawing = drawings[kind];
  return (
    <svg viewBox='-4 -12 208 220' className={className} aria-hidden='true'>
      <Drawing color={pepperColor(name)} />
    </svg>
  );
};

export default Produce;

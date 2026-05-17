// How to make animated gradient border 👇
// https://cruip-tutorials.vercel.app/animated-gradient-border/
function BorderAnimatedContainer({ children }) {
  return (
    <div className="w-full h-full [background:linear-gradient(135deg,rgba(15,23,42,.94),rgba(88,28,135,.42)_38%,rgba(8,47,73,.78)_68%,rgba(15,23,42,.95))_padding-box,conic-gradient(from_var(--border-angle),theme(colors.fuchsia.500/.18)_62%,theme(colors.cyan.300)_72%,theme(colors.pink.500)_81%,theme(colors.violet.400)_90%,theme(colors.cyan.300/.96%,theme(colors.fuchsia.500/.18))_border-box] rounded-2xl border border-transparent flex overflow-hidden shadow-[0_0_34px_rgba(34,211,238,0.25),0_0_70px_rgba(217,70,239,0.16)] transition-shadow duration-300 hover:shadow-[0_0_42px_rgba(34,211,238,0.42),0_0_92px_rgba(236,72,153,0.28)]">
      {children}
    </div>
  );
}
export default BorderAnimatedContainer;

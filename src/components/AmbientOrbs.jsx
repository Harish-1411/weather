export default function AmbientOrbs({ theme }) {
  return (
    <>
      <div className={`absolute top-[-10%] left-[-10%] w-80 h-80 rounded-full ${theme.orb1} blur-3xl animate-pulse`} />
      <div className={`absolute bottom-[-10%] right-[-10%] w-96 h-96 rounded-full ${theme.orb2} blur-3xl animate-pulse`}
        style={{ animationDelay: "1s" }} />
    </>
  );
}
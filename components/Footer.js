export default function Footer() {
  return (
    <footer style={{ borderTop: "1px solid #1f1f23", paddingTop: "50px", paddingBottom: "50px", marginTop: "50px" }}>
      <div className="container text-center text-[#8a8a93] text-sm">
        <p>© {new Date().getFullYear()} Simon Guillou. All rights reserved.</p>
      </div>
    </footer>
  );
}
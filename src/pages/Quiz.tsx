import quizHtml from "../quiz-page.html?raw";

const Quiz = () => (
  <iframe
    title="Quiz de estilo"
    srcDoc={quizHtml}
    style={{
      position: "fixed",
      inset: 0,
      width: "100%",
      height: "100%",
      border: "none",
    }}
    sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox allow-forms allow-same-origin"
  />
);

export default Quiz;

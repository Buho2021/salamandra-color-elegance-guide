import quizHtml from "../quiz-page.html?raw";
import BrandHeader from "@/components/salamandra/BrandHeader";
import MembershipBar from "@/components/salamandra/MembershipBar";

const Quiz = () => (
  <>
    <BrandHeader subNav={<MembershipBar onQuiz />} />
    <iframe
      title="Quiz de estilo"
      srcDoc={quizHtml}
      style={{
        position: "fixed",
        top: "var(--brand-header-height, 7.25rem)",
        left: 0,
        right: 0,
        bottom: 0,
        width: "100%",
        height: "calc(100% - var(--brand-header-height, 7.25rem))",
        border: "none",
      }}
      sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox allow-forms allow-same-origin"
    />
  </>
);

export default Quiz;

import { useRef } from 'react';
import { useReactToPrint } from 'react-to-print';
import Resume from './components/Resume';
import type { ResumeData } from './types/resume';
import resumeData from './data/resume.json';
import './components/Resume.css';
import './App.css';

function App() {
  const resumeRef = useRef<HTMLDivElement>(null);
  const handlePrint = useReactToPrint({
    contentRef: resumeRef,
    documentTitle: '我的简历',
    pageStyle: '',
  });

  const data: ResumeData = resumeData as ResumeData;

  return (
    <div className="container">
      <div className="no-print actions">
        <button className="btn" onClick={handlePrint}>导出 PDF</button>
      </div>
      {/* 将可打印区域放在一个容器内并引用 */}
      <div ref={resumeRef} className="resume-wrap">
        <Resume data={data} />
      </div>
    </div>
  );
}

export default App;

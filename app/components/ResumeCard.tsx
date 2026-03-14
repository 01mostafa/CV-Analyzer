import React from 'react';
import {Link} from "react-router";
import resume from "app/components/ResumeCard";
import Feedback from "../routes/home"
import ScoreCircle from "~/components/ScoreCircle";

const ResumeCard = ({resume:{id, companyName, jobTitle,feedback,imagePath}}: { resume: Resume }) => {
    return (
        <div className="resume-card animate-in fade-in duration-1000 ">
            <Link to={`./resume/${id}`}>
                <div className="resume-card-header">
                    <div className="flex flex-col gap-2">
                        <h2 className="text-black font-bold break-word">
                            {companyName}
                        </h2>
                        <h3 className="text-lg text-gray-500 wrap-break-word ">
                            {jobTitle}
                        </h3>

                    </div>
                    <div className="flex-shrink-0">
                        <ScoreCircle score={feedback.overallScore}/>
                    </div>
                </div>
                <div className="gradient-border animate-in fate-in duration-1000">
                    <div className="w-full h-full">
                        <img
                            src={imagePath}
                            alt="resume"
                            className="object-cover w-full h-[350px] max-sm:h-[200px]"
                        />
                    </div>
                </div>
            </Link>
        </div>
    )
}

export default ResumeCard;
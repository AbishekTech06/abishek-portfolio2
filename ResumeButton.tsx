import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import { profile } from "./portfolio";
import { ButtonLink } from "./Button";

export function ResumeButton() {
  const [resumeAvailable, setResumeAvailable] = useState(false);

  useEffect(() => {
    let cancelled = false;

    fetch(profile.resumePath, { method: "HEAD" })
      .then((response) => {
        const isPdf = response.headers.get("content-type")?.startsWith("application/pdf");
        if (!cancelled) setResumeAvailable(response.ok && Boolean(isPdf));
      })
      .catch((error: unknown) => {
        console.error("Could not check resume availability:", error);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const requestUrl = `mailto:${profile.email}?subject=${encodeURIComponent("Resume request")}`;

  return (
    <ButtonLink
      href={resumeAvailable ? profile.resumePath : requestUrl}
      download={resumeAvailable ? profile.resumeFileName : undefined}
      variant="outline"
    >
      <Download size={16} />
      {resumeAvailable ? "Download Resume" : "Request Resume"}
    </ButtonLink>
  );
}

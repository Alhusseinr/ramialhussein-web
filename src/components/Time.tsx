import React, { useState, useEffect } from "react";
import { Text } from "@chakra-ui/react";
import { terminal, MONO_FONT } from "../theme/terminal";

const TimeComponent = () => {
  const [time, setTime] = useState<Date | null>(null);

  useEffect(() => {
    setTime(new Date());
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <Text fontFamily={MONO_FONT} fontSize="xs" color={terminal.textSecondary}>
      {time
        ? `${time.toLocaleTimeString("en-US", {
            timeZone: "America/New_York",
            hour: "numeric",
            minute: "numeric",
          })} EST`
        : ""}
    </Text>
  );
};

export default TimeComponent;

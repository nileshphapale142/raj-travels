"use client";

import { Card, CardContent } from "@/components/ui/card";
import { useEffect, useState } from "react";

const Map = () => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <Card className="glass-card border-0 shadow-elegant h-full">
        <CardContent className="p-0 h-full">
          <div className="h-full min-h-[600px] rounded-lg overflow-hidden flex items-center justify-center bg-muted/20">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p>Loading map...</p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="glass-card border-0 shadow-elegant h-full">
      <CardContent className="p-0 h-full">
        <div className="h-full min-h-[600px] rounded-lg overflow-hidden">
          <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3774.212429807385!2d72.82978337923083!3d18.921989111047445!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7d1c73a0d5cad%3A0xc70a25a7209c733c!2sGateway%20Of%20India%20Mumbai!5e0!3m2!1sen!2sin!4v1758718866182!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Raj Location Map"
          />
        </div>
      </CardContent>
    </Card>
  );
};

export default Map;
import { Phone, Clock, Truck } from "lucide-react";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

interface SiteSettings {
  store_hours: string;
  whatsapp_number: string;
  announcement_text: string;
}

const TopBar = () => {
  const [settings, setSettings] = useState<SiteSettings>({
    store_hours: "OPEN: Mon, Wed, Fri & Sat - 10am-5pm",
    whatsapp_number: "+254 700 123 456",
    announcement_text: "Local & Global Shipping Available! 📦🌍✈️",
  });

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const { data } = await supabase
        .from("site_settings")
        .select("key, value")
        .in("key", ["store_hours", "whatsapp_number", "announcement_text"]);

      if (data) {
        const newSettings = { ...settings };
        data.forEach((item) => {
          if (item.key in newSettings) {
            newSettings[item.key as keyof SiteSettings] = item.value as string;
          }
        });
        setSettings(newSettings);
      }
    } catch (error) {
      console.error("Error fetching site settings:", error);
    }
  };

  return (
    <div className="bg-primary text-primary-foreground">
      <div className="container flex flex-col items-center justify-between gap-2 py-2 text-xs sm:flex-row sm:gap-4 md:text-sm">
        {/* Store Hours */}
        <div className="flex items-center gap-2">
          <Clock className="h-3.5 w-3.5" />
          <span className="font-medium">{settings.store_hours}</span>
        </div>

        {/* Announcement */}
        <div className="flex items-center gap-2">
          <Truck className="h-3.5 w-3.5" />
          <span>{settings.announcement_text}</span>
        </div>

        {/* WhatsApp */}
        <a
          href={`https://wa.me/${settings.whatsapp_number.replace(/[^0-9+]/g, "")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 transition-smooth hover:opacity-80"
        >
          <Phone className="h-3.5 w-3.5" />
          <span>Call/WhatsApp: {settings.whatsapp_number}</span>
        </a>
      </div>
    </div>
  );
};

export default TopBar;

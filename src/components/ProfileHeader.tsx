import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import { ArrowLeft } from "lucide-react";

interface ProfileHeaderProps {
    showBackButton?: boolean;
}

export default function ProfileHeader({ showBackButton = false }: ProfileHeaderProps) {
    const navigate = useNavigate();

    return (
        <header className="bg-gradient-primary p-4 text-white">
            <div className="flex items-center space-x-3">
                {showBackButton && (
                    <Button variant="ghost" size="icon" onClick={() => navigate(-1)} className="text-white hover:bg-white/20">
                        <ArrowLeft className="h-5 w-5" />
                    </Button>
                )}
                <div className="flex items-center space-x-3" onClick={() => navigate('/profile')}>
                    <Avatar className="h-10 w-10 border-2 border-white/50">
                        <AvatarImage src="/src/assets/01.png" alt="User avatar" />
                        <AvatarFallback>U</AvatarFallback>
                    </Avatar>
                    <div>
                        <h1 className="text-lg font-semibold">Welcome to India</h1>
                        <span className="text-sm">Nashik, Maharashtra</span>
                    </div>
                </div>
            </div>
        </header>
    );
}

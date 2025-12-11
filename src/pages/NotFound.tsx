import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Home, ArrowRight } from "lucide-react";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-background via-background to-primary/5">
      <div className="text-center space-y-6 p-8 max-w-md">
        <div className="relative">
          <h1 className="text-9xl font-bold text-primary/20 select-none">404</h1>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-6xl">🔍</span>
          </div>
        </div>
        
        <div className="space-y-2">
          <h2 className="text-3xl font-bold text-foreground">الصفحة غير موجودة</h2>
          <p className="text-muted-foreground text-lg">
            عذراً، الصفحة التي تبحث عنها غير متوفرة أو تم نقلها
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
          <Button 
            onClick={() => navigate("/")}
            size="lg"
            className="gap-2"
          >
            <Home className="w-5 h-5" />
            العودة للرئيسية
          </Button>
          
          <Button 
            onClick={() => navigate(-1)}
            variant="outline"
            size="lg"
            className="gap-2"
          >
            الصفحة السابقة
            <ArrowRight className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;

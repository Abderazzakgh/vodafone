import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";
import { Loader2, Phone, Mail, Lock, User, Smartphone } from "lucide-react";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    // Check if already logged in
    checkUser();
  }, []);

  const checkUser = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (user) {
      navigate("/");
    }
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        
        toast.success("تم تسجيل الدخول بنجاح", {
          description: "مرحباً بك في نظام إدارة فودافون كاش"
        });
        navigate("/");
      } else {
        // Validation
        if (!fullName.trim()) {
          toast.error("الرجاء إدخال الاسم الكامل");
          setLoading(false);
          return;
        }
        if (!phoneNumber.trim()) {
          toast.error("الرجاء إدخال رقم الهاتف");
          setLoading(false);
          return;
        }
        if (password.length < 6) {
          toast.error("كلمة المرور يجب أن تكون 6 أحرف على الأقل");
          setLoading(false);
          return;
        }

        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: fullName,
              phone_number: phoneNumber,
            },
          },
        });
        
        if (error) throw error;
        
        toast.success("تم إنشاء الحساب بنجاح", {
          description: "سيتم تسجيل دخولك تلقائياً"
        });
        
        // Auto login after signup
        setTimeout(() => {
          navigate("/");
        }, 1000);
      }
    } catch (error: any) {
      console.error("Auth error:", error);
      let errorMessage = "حدث خطأ ما، يرجى المحاولة مرة أخرى";
      
      if (error.message.includes("Invalid login credentials")) {
        errorMessage = "البريد الإلكتروني أو كلمة المرور غير صحيحة";
      } else if (error.message.includes("User already registered")) {
        errorMessage = "البريد الإلكتروني مسجل بالفعل";
      } else if (error.message.includes("Email rate limit exceeded")) {
        errorMessage = "تم تجاوز حد المحاولات، يرجى الانتظار قليلاً";
      }
      
      toast.error("خطأ في التسجيل", {
        description: errorMessage
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-primary/5 to-background p-4">
      <Card className="w-full max-w-md p-8 shadow-elevated border-border/50 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl gradient-primary mb-4 shadow-lg">
            <Phone className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold mb-2">نظام فودافون كاش</h1>
          <p className="text-muted-foreground">
            {isLogin ? "تسجيل الدخول إلى حسابك" : "إنشاء حساب جديد"}
          </p>
        </div>

        <form onSubmit={handleAuth} className="space-y-4">
          {!isLogin && (
            <>
              <div className="space-y-2">
                <Label htmlFor="fullName" className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  الاسم الكامل
                </Label>
                <Input
                  id="fullName"
                  type="text"
                  placeholder="أدخل اسمك الكامل"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required={!isLogin}
                  className="text-right"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phoneNumber" className="flex items-center gap-2">
                  <Smartphone className="w-4 h-4" />
                  رقم الهاتف
                </Label>
                <Input
                  id="phoneNumber"
                  type="tel"
                  placeholder="01xxxxxxxxx"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  required={!isLogin}
                  className="text-right"
                  dir="ltr"
                />
              </div>
            </>
          )}

          <div className="space-y-2">
            <Label htmlFor="email" className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              البريد الإلكتروني
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="example@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="text-right"
              dir="ltr"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="flex items-center gap-2">
              <Lock className="w-4 h-4" />
              كلمة المرور
            </Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              className="text-right"
            />
            {!isLogin && (
              <p className="text-xs text-muted-foreground">
                يجب أن تكون كلمة المرور 6 أحرف على الأقل
              </p>
            )}
          </div>

          <Button
            type="submit"
            className="w-full gradient-primary hover:opacity-90 transition-opacity"
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader2 className="ml-2 h-4 w-4 animate-spin" />
                جاري المعالجة...
              </>
            ) : isLogin ? (
              "تسجيل الدخول"
            ) : (
              "إنشاء حساب"
            )}
          </Button>
        </form>

        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={() => {
              setIsLogin(!isLogin);
              // Clear form
              setEmail("");
              setPassword("");
              setFullName("");
              setPhoneNumber("");
            }}
            className="text-sm text-primary hover:underline transition-all"
            disabled={loading}
          >
            {isLogin
              ? "ليس لديك حساب؟ سجل الآن"
              : "لديك حساب بالفعل؟ سجل الدخول"}
          </button>
        </div>

        <div className="mt-8 pt-6 border-t border-border/50">
          <div className="text-center text-xs text-muted-foreground space-y-1">
            <p>نظام متكامل لإدارة عمليات فودافون كاش</p>
            <p>تتبع المعاملات • إدارة الاشتراكات • تقارير تفصيلية</p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Auth;

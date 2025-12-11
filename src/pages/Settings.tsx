import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import AppNavigation from "@/components/AppNavigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Loader2, User, Phone, Calendar, Key, Copy, Shield } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Settings = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [profile, setProfile] = useState<any>(null);
  const [subscription, setSubscription] = useState<any>(null);
  const [apiKey, setApiKey] = useState("");
  const [copiedApi, setCopiedApi] = useState(false);

  const [formData, setFormData] = useState({
    full_name: "",
    phone_number: "",
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        navigate("/auth");
        return;
      }

      // Generate API key (user ID based)
      setApiKey(user.id);

      const { data: profileData } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();

      const { data: subscriptionData } = await supabase
        .from("subscriptions")
        .select("*")
        .eq("user_id", user.id)
        .eq("status", "active")
        .single();

      if (profileData) {
        setProfile(profileData);
        setFormData({
          full_name: profileData.full_name || "",
          phone_number: profileData.phone_number || "",
        });
      }

      setSubscription(subscriptionData);
    } catch (error: any) {
      console.error("Error loading settings:", error);
      toast.error("حدث خطأ في تحميل البيانات");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) return;

      const { error } = await supabase
        .from("profiles")
        .update({
          full_name: formData.full_name,
          phone_number: formData.phone_number,
        })
        .eq("id", user.id);

      if (error) throw error;

      toast.success("تم تحديث الملف الشخصي بنجاح");
      loadData();
    } catch (error: any) {
      console.error("Error updating profile:", error);
      toast.error("حدث خطأ أثناء التحديث");
    } finally {
      setSaving(false);
    }
  };

  const handleActivateSubscription = async () => {
    setSaving(true);
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) return;

      const endDate = new Date();
      endDate.setMonth(endDate.getMonth() + 1);

      const { error } = await supabase.from("subscriptions").insert({
        user_id: user.id,
        subscription_type: "monthly",
        status: "active",
        start_date: new Date().toISOString(),
        end_date: endDate.toISOString(),
        monthly_limit: 150000,
      });

      if (error) throw error;

      toast.success("تم تفعيل الاشتراك بنجاح", {
        description: "اشتراكك الشهري نشط الآن"
      });
      loadData();
    } catch (error: any) {
      console.error("Error activating subscription:", error);
      toast.error("حدث خطأ أثناء تفعيل الاشتراك");
    } finally {
      setSaving(false);
    }
  };

  const copyApiKey = () => {
    navigator.clipboard.writeText(apiKey);
    setCopiedApi(true);
    toast.success("تم نسخ مفتاح API");
    setTimeout(() => setCopiedApi(false), 2000);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-secondary">
      <AppNavigation />

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">الإعدادات</h1>
            <p className="text-muted-foreground">إدارة الحساب والاشتراك</p>
          </div>
        </div>

        <Tabs defaultValue="profile" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="profile">الحساب</TabsTrigger>
            <TabsTrigger value="subscription">الاشتراك</TabsTrigger>
            <TabsTrigger value="api">API</TabsTrigger>
          </TabsList>

          <TabsContent value="profile">
            <Card className="p-6 shadow-card">
              <form onSubmit={handleUpdateProfile} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="full_name" className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    الاسم الكامل
                  </Label>
                  <Input
                    id="full_name"
                    value={formData.full_name}
                    onChange={(e) =>
                      setFormData({ ...formData, full_name: e.target.value })
                    }
                    className="text-right"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone_number" className="flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    رقم الهاتف
                  </Label>
                  <Input
                    id="phone_number"
                    type="tel"
                    value={formData.phone_number}
                    onChange={(e) =>
                      setFormData({ ...formData, phone_number: e.target.value })
                    }
                    className="text-right"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full gradient-primary"
                  disabled={saving}
                >
                  {saving ? (
                    <>
                      <Loader2 className="ml-2 h-4 w-4 animate-spin" />
                      جاري الحفظ...
                    </>
                  ) : (
                    "حفظ التغييرات"
                  )}
                </Button>
              </form>
            </Card>
          </TabsContent>

          <TabsContent value="subscription">
            <Card className="p-6 shadow-card">
              {subscription ? (
                <div className="space-y-6">
                  <div className="flex items-center justify-between p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                    <div className="flex items-center gap-3">
                      <Calendar className="w-5 h-5 text-green-600" />
                      <div>
                        <p className="font-medium">الاشتراك نشط</p>
                        <p className="text-sm text-muted-foreground">
                          حتى{" "}
                          {new Date(subscription.end_date).toLocaleDateString("ar-EG")}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between p-3 rounded-lg bg-muted/50">
                      <span className="text-muted-foreground">نوع الاشتراك</span>
                      <span className="font-medium">شهري</span>
                    </div>
                    <div className="flex justify-between p-3 rounded-lg bg-muted/50">
                      <span className="text-muted-foreground">الحد الشهري</span>
                      <span className="font-medium">
                        {subscription.monthly_limit?.toLocaleString()} جنيه
                      </span>
                    </div>
                  </div>

                  <Button variant="outline" className="w-full">
                    تجديد الاشتراك
                  </Button>
                </div>
              ) : (
                <div className="text-center py-8">
                  <Calendar className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-lg font-bold mb-2">لا يوجد اشتراك نشط</h3>
                  <p className="text-muted-foreground mb-6">
                    قم بتفعيل اشتراك شهري للبدء في استخدام النظام
                  </p>
                  <Button
                    onClick={handleActivateSubscription}
                    className="gradient-primary"
                    disabled={saving}
                  >
                    {saving ? (
                      <>
                        <Loader2 className="ml-2 h-4 w-4 animate-spin" />
                        جاري التفعيل...
                      </>
                    ) : (
                      "تفعيل اشتراك شهري"
                    )}
                  </Button>
                </div>
              )}
            </Card>
          </TabsContent>

          <TabsContent value="api">
            <Card className="p-6 shadow-card">
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
                    <Key className="w-5 h-5" />
                    مفتاح API الخاص بك
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    استخدم هذا المفتاح لإرسال الرسائل من تطبيق SMS Gateway
                  </p>
                </div>

                <div className="space-y-2">
                  <Label>User ID / API Key</Label>
                  <div className="flex gap-2">
                    <Input value={apiKey} readOnly className="text-left font-mono text-sm" />
                    <Button onClick={copyApiKey} variant="outline" className="gap-2">
                      {copiedApi ? (
                        <>
                          <Copy className="w-4 h-4" />
                          تم النسخ
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          نسخ
                        </>
                      )}
                    </Button>
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-muted/50 space-y-2">
                  <p className="font-medium">API Endpoint:</p>
                  <code className="block p-3 bg-card rounded text-xs overflow-x-auto text-left break-all" dir="ltr">
                    {window.location.origin}/functions/v1/receive-sms
                  </code>
                </div>

                <Button
                  onClick={() => navigate("/api-docs")}
                  variant="outline"
                  className="w-full"
                >
                  عرض وثائق API
                </Button>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Settings;

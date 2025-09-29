import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Button, Card, Checkbox, TextField, useTheme } from "heroui-native";
import { useState } from "react";
import { Image, KeyboardAvoidingView, Platform, Pressable, StyleSheet, View } from "react-native";
import Animated, { FadeInUp } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import BG from '../../../../assets/background.png';
import { AppText } from "../../../components/app-text";
export default function Login() {
  const { colors, isDark } = useTheme();

  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleLogin = async () => {
    // Reset errors
    setEmailError("");
    setPasswordError("");

    // Validation
    if (!email) {
      setEmailError("Email é obrigatório");
      return;
    }
    if (!validateEmail(email)) {
      setEmailError("Email inválido");
      return;
    }
    if (!password) {
      setPasswordError("Senha é obrigatória");
      return;
    }
    if (password.length < 6) {
      setPasswordError("Senha deve ter pelo menos 6 caracteres");
      return;
    }

    setIsLoading(true);

    // Simulate login API call
    setTimeout(() => {
      setIsLoading(false);
      // Navigate to home or handle success
      console.log("Login successful");
    }, 2000);
  };

  const handleForgotPassword = () => {
    console.log("Forgot password pressed");
  };

  const handleSignUp = () => {
    console.log("Sign up pressed");
  };

  const handleSocialLogin = (provider: string) => {
    console.log(`${provider} login pressed`);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-background"
    >
      <View
        className="flex-1 px-6"
        style={{ paddingTop: insets.top + 12, paddingBottom: insets.bottom + 12 }}
      >
        {/* Background Image */}
        <Animated.View
          style={StyleSheet.absoluteFill}
          entering={FadeInUp.duration(1000)}
        >
          <Image source={BG} style={StyleSheet.absoluteFill} blurRadius={50} />
        </Animated.View>

        {/* Header */}
        <View className="items-center mt-2 mb-4">
          {/* <View
            className="w-20 h-20 bg-background/50 rounded-full items-center justify-center mb-4"
          >
            <Ionicons name="wallet-outline" size={40} className="text-foreground" />
          </View> */}
          <AppText
            className="text-3xl font-bold mb-2"

          >
            Næncy
          </AppText>
          <AppText
            className="text-sm font-medium text-center tracking-wider uppercase"

          >
            Control your finance
          </AppText>
        </View>

        {/* Login Card */}
        <Card
          className="backdrop-blur-sm border-0 rounded-3xl shadow-2xl"

        >
          <Card.Body className="p-8">
            <View className="gap-6">
              {/* Title */}
              <View className="items-center mb-2">
                <AppText className="text-2xl font-bold text-foreground mb-2">
                  Bem-vindo de volta
                </AppText>
                <AppText className="text-sm text-muted-foreground text-center">
                  Entre com sua conta para continuar
                </AppText>
              </View>


              <TextField
                isRequired
                isInvalid={!!emailError}
              >
                <TextField.Label>Email</TextField.Label>
                <TextField.Input
                  placeholder="Digite seu email"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={email}
                  onChangeText={setEmail}
                >
                  <TextField.InputStartContent className="pointer-events-none">
                    <Ionicons
                      name="mail-outline"
                      size={16}
                      color={colors.mutedForeground}
                    />
                  </TextField.InputStartContent>
                </TextField.Input>
                {emailError && (
                  <TextField.ErrorMessage>{emailError}</TextField.ErrorMessage>
                )}
              </TextField>

              {/* Password Field */}
              <TextField
                isRequired
                isInvalid={!!passwordError}
              >
                <TextField.Label>Senha</TextField.Label>
                <TextField.Input
                  placeholder="Digite sua senha"
                  secureTextEntry={!showPassword}
                  value={password}
                  onChangeText={setPassword}
                >
                  <TextField.InputStartContent className="pointer-events-none">
                    <Ionicons
                      name="lock-closed-outline"
                      size={16}
                      color={colors.mutedForeground}
                    />
                  </TextField.InputStartContent>
                  <TextField.InputEndContent>
                    <Pressable onPress={() => setShowPassword(!showPassword)}>
                      <Ionicons
                        name={showPassword ? "eye-off-outline" : "eye-outline"}
                        size={16}
                        color={colors.mutedForeground}
                      />
                    </Pressable>
                  </TextField.InputEndContent>
                </TextField.Input>
                {passwordError && (
                  <TextField.ErrorMessage>{passwordError}</TextField.ErrorMessage>
                )}
              </TextField>


              <View className="flex-row items-center justify-between">
                <View className="items-center flex-row gap-2">
                  <Checkbox
                    isSelected={rememberMe}
                    onSelectedChange={setRememberMe}
                  />
                  <AppText className="text-xs text-muted-foreground">Lembrar-me</AppText>
                </View>

                <Pressable onPress={handleForgotPassword}>
                  <AppText className="text-sm text-accent font-medium">
                    Esqueci a senha
                  </AppText>
                </Pressable>
              </View>


              <Button
                onPress={handleLogin}
                className="mt-4"
              >
                <Button.LabelContent>
                  {isLoading ? "Entrando..." : "Entrar"}
                </Button.LabelContent>
              </Button>


              <View className="flex-row items-center my-4">
                <View className="flex-1 h-px bg-border" />
                <AppText className="mx-4 text-sm text-muted-foreground">
                  ou continue com
                </AppText>
                <View className="flex-1 h-px bg-border" />
              </View>

              <View className="flex-row gap-3">
                <Button
                  variant="secondary"
                  className="flex-1"
                  onPress={() => handleSocialLogin("Google")}
                >
                  <Button.StartContent>
                    <Ionicons name="logo-google" size={18} color={colors.foreground} />
                  </Button.StartContent>
                  <Button.LabelContent>Google</Button.LabelContent>
                </Button>

                <Button
                  variant="secondary"
                  className="flex-1"
                  onPress={() => handleSocialLogin("Apple")}
                >
                  <Button.StartContent>
                    <Ionicons name="logo-apple" size={18} color={colors.foreground} />
                  </Button.StartContent>
                  <Button.LabelContent>Apple</Button.LabelContent>
                </Button>
              </View>

              <View className="items-center flex-row gap-2 mt-6">
                <AppText className="text-sm text-muted-foreground">
                  Não tem uma conta?{" "}
                </AppText>
                <Pressable onPress={handleSignUp}>
                  <AppText className="text-sm text-accent font-semibold">
                    Cadastre-se
                  </AppText>
                </Pressable>
              </View>
            </View>
          </Card.Body>
        </Card>
      </View>
    </KeyboardAvoidingView>
  );
}
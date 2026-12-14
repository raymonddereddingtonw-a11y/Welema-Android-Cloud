package com.welema.mining

import androidx.biometric.BiometricManager
import androidx.biometric.BiometricPrompt
import androidx.core.content.ContextCompat
import androidx.fragment.app.FragmentActivity

class SecurityManager(
    private val activity: FragmentActivity
) {
    fun isBiometricAvailable(): Boolean {
        val manager = BiometricManager.from(activity)

        return manager.canAuthenticate(
            BiometricManager.Authenticators.BIOMETRIC_STRONG
        ) == BiometricManager.BIOMETRIC_SUCCESS
    }

    fun authenticate(
        success: () -> Unit,
        failure: (String) -> Unit
    ) {
        val executor = ContextCompat.getMainExecutor(activity)

        val prompt = BiometricPrompt(
            activity,
            executor,
            object : BiometricPrompt.AuthenticationCallback() {
                override fun onAuthenticationSucceeded(
                    result: BiometricPrompt.AuthenticationResult
                ) {
                    success()
                }

                override fun onAuthenticationError(
                    code: Int,
                    message: CharSequence
                ) {
                    failure(message.toString())
                }
            }
        )

        val info = BiometricPrompt.PromptInfo.Builder()
            .setTitle("WELEMA MINING")
            .setSubtitle("Autenticação segura")
            .setNegativeButtonText("Cancelar")
            .build()

        prompt.authenticate(info)
    }
}

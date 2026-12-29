package com.ultron.phone

import java.util.Locale

/** True when the phone is set to French. */
internal fun inFrench(): Boolean = Locale.getDefault().language == "fr"

/** Picks the sentence for the phone's language. Protocol strings (ok, STOP, Done...) stay as they are. */
fun tr(en: String, fr: String): String = if (inFrench()) fr else en

// tweaks-host.jsx — wraps the TweaksPanel with NOE·R-specific controls

function TweaksPanelHost({ t, setTweak }) {
  // Sync incoming tweak changes to localStorage so other pages pick them up
  React.useEffect(() => { writeSavedTweaks(t); }, [t]);

  return (
    <TweaksPanel title="Tweaks">
      <TweakSection label="Palette tone" />
      <TweakRadio
        label="Mood"
        value={t.palette}
        options={["warm", "stone", "gallery", "ink"]}
        onChange={(v) => setTweak("palette", v)}
      />

      <TweakSection label="Typography" />
      <TweakSelect
        label="Pairing"
        value={t.typePair}
        options={[
          { value: "montserrat", label: "Montserrat (sans, all caps)" },
          { value: "cormorant",  label: "Cormorant + Manrope" },
          { value: "playfair",   label: "Playfair + Inter Tight" },
          { value: "italiana",   label: "Italiana + Manrope" },
          { value: "times",      label: "Times + Helvetica" },
        ]}
        onChange={(v) => setTweak("typePair", v)}
      />

      <TweakSection label="Motion" />
      <TweakToggle
        label="Custom cursor"
        value={t.customCursor}
        onChange={(v) => setTweak("customCursor", v)}
      />
      <TweakToggle
        label="Magnetic buttons"
        value={t.magnetic}
        onChange={(v) => setTweak("magnetic", v)}
      />
    </TweaksPanel>
  );
}

window.TweaksPanelHost = TweaksPanelHost;

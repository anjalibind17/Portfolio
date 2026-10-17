from pathlib import Path

import streamlit as st

import content as c

st.set_page_config(page_title=f"{c.NAME} | {c.ROLE}", layout="centered")

st.markdown(
    """
    <style>
    .block-container {max-width: 880px; padding-top: 2.5rem; padding-bottom: 4rem;}
    .tag {display:inline-block; padding:2px 11px; margin:3px 6px 3px 0; border-radius:999px;
          background:rgba(99,102,241,.14); font-size:.82rem;}
    .muted {opacity:.75;}
    </style>
    """,
    unsafe_allow_html=True,
)


def tags(items):
    st.markdown("".join(f'<span class="tag">{i}</span>' for i in items), unsafe_allow_html=True)


# ---------------- Hero ----------------
st.title(c.NAME)
st.subheader(c.ROLE)
st.write(c.TAGLINE)

cols = st.columns(4)
with cols[0]:
    st.link_button("GitHub", c.GITHUB, use_container_width=True)
with cols[1]:
    st.link_button("LinkedIn", c.LINKEDIN, use_container_width=True)
with cols[2]:
    st.link_button("Email", f"mailto:{c.EMAIL}", use_container_width=True)
with cols[3]:
    resume = Path(c.RESUME_PATH)
    if resume.exists():
        st.download_button(
            "Resume (PDF)",
            data=resume.read_bytes(),
            file_name=resume.name,
            mime="application/pdf",
            use_container_width=True,
        )

# ---------------- About ----------------
st.header("About")
st.write(c.ABOUT)

# ---------------- Projects ----------------
st.header("Projects")
for p in c.PROJECTS:
    with st.container(border=True):
        st.subheader(p["title"])
        st.markdown(f'<span class="muted">{p["problem"]}</span>', unsafe_allow_html=True)

        metric_cols = st.columns(len(p["metrics"]))
        for col, (label, value) in zip(metric_cols, p["metrics"]):
            col.metric(label, value)

        for h in p["highlights"]:
            st.markdown(f"- {h}")

        tags(p["tech"])

        links = [(name, url) for name, url in (("Live demo", p["demo"]), ("GitHub", p["github"])) if url]
        if links:
            link_cols = st.columns(len(links) + 2)
            for col, (name, url) in zip(link_cols, links):
                col.link_button(name, url, use_container_width=True)

# ---------------- Skills ----------------
st.header("Skills")
for group, items in c.SKILLS.items():
    st.markdown(f"**{group}**")
    tags(items)

# ---------------- Education ----------------
st.header("Education")
for line in c.EDUCATION:
    st.markdown(f"- {line}")

if c.CERTIFICATES:
    st.subheader("Certificates")
    for line in c.CERTIFICATES:
        st.markdown(f"- {line}")

# ---------------- Contact ----------------
st.header("Contact")
st.write(f"Email: [{c.EMAIL}](mailto:{c.EMAIL})")
st.write(f"[LinkedIn]({c.LINKEDIN}) | [GitHub]({c.GITHUB})")

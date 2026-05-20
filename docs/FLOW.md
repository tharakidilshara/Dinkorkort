# Körkort Practice Web App — Flowcharts

Flow diagrams for the B-licence and taxi-licence practice site (study path, practice, mock tests, paper tests, explanations).

> **Visual version:** Open [`FLOW-diagrams.html`](./FLOW-diagrams.html) in your browser for rendered diagrams (sidebar navigation, print to PDF).

---

## 1. App entry and licence selection

```mermaid
flowchart TD
    Start([User opens site]) --> Home[Home page]
    Home --> Choose{Licence type?}
    Choose -->|B-körkort| BHub[B licence hub]
    Choose -->|Taxi| TaxiHub[Taxi licence hub]
    BHub --> BMenu[B menu]
    TaxiHub --> TaxiMenu[Taxi menu]
```

---

## 2. Main menu (per licence: B or Taxi)

```mermaid
flowchart TD
    Hub[Licence hub] --> Menu{What to do?}
    Menu -->|Follow curriculum| Path[Study path / modules]
    Menu -->|Train one topic| Topic[Practice by topic]
    Menu -->|Mixed training| Mock[Mock test]
    Menu -->|Exam simulation| Paper[Paper test - timed]
    Menu -->|See progress| Progress[Progress & weak areas]
    Path --> Hub
    Topic --> Hub
    Mock --> Hub
    Paper --> Hub
    Progress --> Hub
```

---

## 3. Study path flow (guided learning)

```mermaid
flowchart TD
    Path[Study path overview] --> ModList[Module list with status]
    ModList --> PickMod{Select module}
    PickMod --> Intro[Module intro / theory]
    Intro --> ModPractice[Module practice questions]
    ModPractice --> Ans{Answer}
    Ans --> ShowExp[Show correct + explanation]
    ShowExp --> MoreQ{More in module?}
    MoreQ -->|Yes| ModPractice
    MoreQ -->|No| MiniCheck[Module mini-quiz]
    MiniCheck --> MiniResult[Mini-quiz result]
    MiniResult --> ReviewMini{Review mistakes?}
    ReviewMini -->|Yes| ExpList[Explanations per wrong answer]
    ReviewMini -->|No| UpdateProg[Mark module progress]
    ExpList --> UpdateProg
    UpdateProg --> ModList
    ModList --> AllDone{All modules done?}
    AllDone -->|Suggest| SuggestMock[Suggest mock / paper test]
```

---

## 4. Practice by topic flow

```mermaid
flowchart TD
    Topic[Practice by topic] --> CatList[Choose category / subtopic]
    CatList --> ModePick{Mode?}
    ModePick -->|Learn| Learn[Timer off - explanation after each]
    ModePick -->|Practice| Pract[Optional timer - explanation after each]
    Learn --> QLoop[Show question]
    Pract --> QLoop
    QLoop --> Answer[User selects answer]
    Answer --> Feedback[Correct / wrong + explanation]
    Feedback --> NextQ{Continue?}
    NextQ -->|Next question| QLoop
    NextQ -->|Stop| Summary[Session summary]
    Summary --> CatList
```

---

## 5. Mock test flow (timed, explanations after finish)

```mermaid
flowchart TD
    MockStart[Mock test setup] --> Rules[Show rules: time, questions, pass criteria]
    Rules --> Confirm{Start?}
    Confirm -->|No| BackHub[Back to hub]
    Confirm -->|Yes| Run[Run mock test]
    Run --> Q[Question N - timer running]
    Q --> Select[User selects answer - no explanation yet]
    Select --> Save[Save answer]
    Save --> LastQ{Last question?}
    LastQ -->|No| Q
    LastQ -->|Yes| Submit{Submit or time up?}
    Submit --> Score[Calculate score - pass / fail]
    Score --> Result[Results screen]
    Result --> Choice{Next step?}
    Choice -->|Review all| Review[Question list + explanations]
    Choice -->|Review mistakes only| Wrong[Wrong answers + explanations]
    Choice -->|Retry| MockStart
    Choice -->|Home| BackHub
    Review --> BackHub
    Wrong --> BackHub
```

---

## 6. Paper test flow (full exam simulation)

```mermaid
flowchart TD
    PaperStart[Paper test setup] --> ExamRules[Full exam rules - B or Taxi config]
    ExamRules --> Ready{Ready to start?}
    Ready -->|No| Hub[Back to hub]
    Ready -->|Yes| Strict[Strict countdown starts]
    Strict --> Page[One question per screen - paper style]
    Page --> Nav{User action}
    Nav -->|Answer & next| Page
    Nav -->|Flag for review| Flag[Mark question]
    Flag --> Page
    Nav -->|Jump to question| Page
    Strict --> TimeCheck{Time remaining?}
    TimeCheck -->|0| AutoSubmit[Auto-submit]
    TimeCheck -->|Yes| Nav
    Nav -->|Submit exam| ManualSubmit[Manual submit]
    AutoSubmit --> Final[Final scoring]
    ManualSubmit --> Final
    Final --> PassFail[Pass / fail vs licence rules]
    PassFail --> ExamResult[Exam result screen]
    ExamResult --> Post{After exam}
    Post -->|Review mistakes| Mistakes[Mistakes + explanations only]
    Post -->|Full review| FullRev[All questions + explanations]
    Post -->|New paper test| PaperStart
    Post -->|Study weak topics| Weak[Practice weak categories]
    Mistakes --> Hub
    FullRev --> Hub
    Weak --> Hub
```

---

## 7. Explanation display (by mode)

```mermaid
flowchart LR
    subgraph Learn_Practice
        A1[Answer] --> A2[Immediate explanation]
    end
    subgraph Mock_Paper
        B1[Answer during test] --> B2[No explanation]
        B2 --> B3[Test ends]
        B3 --> B4[Explanation on review screen]
    end
```

---

## 8. Progress and weak areas (no login, v1)

```mermaid
flowchart TD
    Progress[Progress page] --> Local[Read localStorage]
    Local --> Show[Show: modules done, last scores, weak tags]
    Show --> Action{User action}
    Action -->|Practice weak topic| Topic[Practice by topic - filtered]
    Action -->|Continue path| Path[Study path]
    Action -->|Take mock| Mock[Mock test]
    Topic --> Hub[Back to hub]
    Path --> Hub
    Mock --> Hub
```

---

## 9. End-to-end user journey (simplified)

```mermaid
flowchart TD
    A([Visit site]) --> B[Choose B or Taxi]
    B --> C[Study path - modules + explanations]
    C --> D[Practice by topic]
    D --> E[Mock test - timed]
    E --> F{Pass mock consistently?}
    F -->|Not yet| C
    F -->|Yes| G[Paper test - full timed exam]
    G --> H{Pass paper?}
    H -->|No| I[Review mistakes + weak topics]
    I --> C
    H -->|Yes| J([Ready for real prov])
```

---

## 10. Future paid content (not v1)

```mermaid
flowchart TD
    v1[v1 - free] --> Account[Optional: create account]
    Account --> Paid{Subscribe?}
    Paid -->|Yes| Premium[Premium question packs / analytics]
    Paid -->|No| v1
```

---

## Quick reference

| Flow | Purpose |
|------|---------|
| 1 | Entry → B or Taxi |
| 2 | Main navigation per licence |
| 3 | Guided study path with explanations |
| 4 | Topic practice (learn / practice) |
| 5 | Mock test — timer, review after |
| 6 | Paper test — strict exam simulation |
| 7 | When explanations appear |
| 8 | Progress without login |
| 9 | Ideal user journey start → exam ready |
| 10 | Paid content later |

## Suggested routes (implementation)

| Route | Maps to flow |
|-------|----------------|
| `/` | 1 — Home, licence choice |
| `/b`, `/taxi` | 2 — Licence hub |
| `/b/study`, `/taxi/study` | 3 — Study path |
| `/b/practice`, `/taxi/practice` | 4 — Practice by topic |
| `/b/mock`, `/taxi/mock` | 5 — Mock test |
| `/b/exam`, `/taxi/exam` | 6 — Paper test |
| `/b/progress`, `/taxi/progress` | 8 — Progress |

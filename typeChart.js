const typeChart = {

    炎:{
        炎:0.5,
        水:0.5,
      龍:0.5,
      虹:0.5,
        風:2,
        氷:2,
        鋼:2,
        おとこ:2
    },

    水:{
        炎:2,
        水:0.5,
      虹:0.5,
      龍:0.5,
        大地:2
    },

    雷:{
        水:2,
        雷:0.5,
      龍:0.5,
        鋼:2,
        大地:0,
        虹:0.5
    },

    風:{
        炎:0.5,
        風:0.5,
        月:2,
        霊:0.5,
        鋼:0.5
    },

    月:{
        風:0.5,
        月:0.5,
        氷:2,
        血:0.5,
        聖:0.5,
        虹:2
    },

    氷:{
        炎:0.5,
        水:0.5,
        氷:0.5,
        血:2,
      龍:2,
        鋼:0.5,
        大地:2
    },

    血:{
        血:0.5,
        霊:2,
        聖:0.5,
        鋼:0.5,
      幻:0.5,
        おとこ:0.5
    },

    霊:{
        風:0.5,
        月:2,
        血:0,
        霊:2,
        聖:0.5,
        闇:0.5,
      幻:0.5,
       無:0
    },

    聖:{
        血:2,
        霊:2,
        聖:0.5,
        闇:2,
      幻:0.5,
        毒:0.5
    },

    闇:{
        血:0.5,
        霊:0.5,
        聖:2,
        闇:0.5,
      龍:0.5,
        虹:2,
      幻:2,
    },

    鋼:{
        炎:0.5,
        水:0.5,
        雷:0.5,
        氷:2,
        鋼:0.5
    },

    毒:{
        霊:0.5,
        聖:2,
        鋼:0,
        毒:0.5,
        大地:0.5,
        おとこ:0.5
    },

    大地:{
        炎:2,
        雷:2,
        風:0.5,
        鋼:2,
        毒:2
    },

    虹:{
        炎:2,
        水:2,
        雷:2,
      幻:2,
        月:0.5,
        闇:0.5
    },

    おとこ:{
        炎:2,
        おとこ:0.5
    },

    無:{
      幻:2,
        霊:0,
        鋼:0.5
    },

  龍:{
        龍:2,
        闇:2,
        鋼:0.5,
    　　聖:0,
    },

  幻:{
        虹:2,
        聖:2,
    血:2,
    霊:2,
        無:0.5,
    　　闇:0.5,
    },

};

function getTypeEffectiveness(moveTypes, defenderTypes) {

    if (!Array.isArray(moveTypes)) {
        moveTypes = [moveTypes];
    }

    if (!Array.isArray(defenderTypes)) {
        defenderTypes = [defenderTypes];
    }

    let rate = 1;

    moveTypes.forEach(moveType => {

        defenderTypes.forEach(defenderType => {

            if (
                typeChart[moveType] &&
                typeChart[moveType][defenderType] !== undefined
            ) {
                rate *= typeChart[moveType][defenderType];
            }

        });

    });

    return rate;

}
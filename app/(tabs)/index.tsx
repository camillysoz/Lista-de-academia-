import React, {use, useEffect, useMemo, useState} from "react";
import {
Text,
View,
FlatList,
StyleSheet,
ActivityIndicator,
TouchableOpacity,
TextInput,
Modal,
} from 'react-native'

// tipo da lsita 

type Listas = {
  nome: string 
  idade: string 
  objetivo: string 
  descricao: string 
  tempo: string
}

// função do app 

export default function App(){
  const [alunos, setAlunos] = useState<Listas[]>([]);

  const [carregando, setCarregando] = useState(false);

  const [buscarAlunos, setBuscarAlunos] = useState('');

  const [modalVisivel, setModalVisivel] = useState(false);

  const [nome, setNome] = useState('');

  const [idade, setIdade] = useState('');

  const [objetivo, setObjetivo] = useState('');

  const [descricao, setDescricao] = useState('');

  const [tempo, setTempo] = useState('');



  useEffect(() => {

  setCarregando(true)

  setTimeout(() => {

    setAlunos([
      {
        nome: 'Carlos',
        idade: '22',
        objetivo: 'Hipertrofia',
        descricao: 'Treino pesado',
        tempo: '1 ano'
      },

      {
        nome: 'Ana',
        idade: '19',
        objetivo: 'Emagrecimento',
        descricao: 'Treino funcional',
        tempo: '6 meses'
      }
    ])

    setCarregando(false)

  }, 2000)

  }, [])

  const alunosFiltrados = useMemo(() => {
    return alunos.filter((item) => 
      item.nome.toLocaleLowerCase().includes(
        buscarAlunos.toLowerCase()
      )
    );
  }, [buscarAlunos, alunos])

  function adicionarAlunos(){
    
    const novoAluno = {
      nome,
      idade,
      objetivo,
      descricao,
      tempo,
    }

    setAlunos((prev) => [...prev, novoAluno]);

    setModalVisivel(false);

    setNome('');
    setIdade('');
    setObjetivo('');
    setDescricao('');
    setTempo('');

  }

   return (

    <View style={styles.container}>

      <Text style={styles.titulo}>
        Lista da Academia
      </Text>

      {/* busca */}

      <TextInput
        placeholder="Buscar aluno..."
        style={styles.input}
        value={buscarAlunos}
        onChangeText={setBuscarAlunos}
      />

      {/* botão adicionar */}

      <TouchableOpacity
        style={styles.botao}
        onPress={() => setModalVisivel(true)}
      >

        <Text style={styles.textoBotao}>
          Adicionar
        </Text>

      </TouchableOpacity>

      {/* loading ou lista */}

      {
        carregando ? (

          <ActivityIndicator size="large" />

        ) : (

          <FlatList
            data={alunosFiltrados}
            keyExtractor={(item, index) => index.toString()}

            renderItem={({ item }) => (

              <View style={styles.card}>

                <Text style={styles.texto}>
                  Nome: {item.nome}
                </Text>

                <Text style={styles.texto}>
                  Idade: {item.idade}
                </Text>

                <Text style={styles.texto}>
                  Objetivo: {item.objetivo}
                </Text>

                <Text style={styles.texto}>
                  Descrição: {item.descricao}
                </Text>

                <Text style={styles.texto}>
                  Tempo: {item.tempo}
                </Text>

              </View>

            )}
          />

        )
      }

      {/* modal */}

      <Modal
        visible={modalVisivel}
        animationType="slide"
      >

        <View style={styles.modal}>

          <Text style={styles.tituloModal}>
            Novo Aluno
          </Text>

          <TextInput
            placeholder="Nome"
            style={styles.input}
            value={nome}
            onChangeText={setNome}
          />

          <TextInput
            placeholder="Idade"
            style={styles.input}
            value={idade}
            keyboardType="numeric"

            onChangeText={(texto) => {
              const apenasNumeros = texto.replace(/[^0-9]/g, '')

              setIdade(apenasNumeros)
            }}
          />

          <TextInput
            placeholder="Objetivo"
            style={styles.input}
            value={objetivo}
            onChangeText={setObjetivo}
          />

          <TextInput
            placeholder="Descrição"
            style={styles.input}
            value={descricao}
            onChangeText={setDescricao}
          />

          <TextInput
            placeholder="Tempo de treino"
            style={styles.input}
            value={tempo}
            onChangeText={setTempo}
          />

          {/* salvar */}

          <TouchableOpacity
            style={styles.botao}
            onPress={adicionarAlunos}
          >

            <Text style={styles.textoBotao}>
              Salvar
            </Text>

          </TouchableOpacity>

          {/* fechar modal */}

          <TouchableOpacity
            style={styles.botaoFechar}
            onPress={() => setModalVisivel(false)}
          >

            <Text style={styles.textoBotao}>
              Fechar
            </Text>

          </TouchableOpacity>

        </View>

      </Modal>

    </View>
  );
}

// estilos

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
    marginTop: 40,
    backgroundColor: "#fff",
  },

  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },

  tituloModal: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
  },

  botao: {
    backgroundColor: "#000",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 10,
  },

  botaoFechar: {
    backgroundColor: "#444",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },

  textoBotao: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },

  card: {
    backgroundColor: "#f2f2f2",
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
  },

  texto: {
    fontSize: 16,
    marginBottom: 4,
  },

  modal: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#fff",
  },

  });



